const pool = require('./db');
const { EmbedBuilder } = require('discord.js');
const { getPrayerTimes } = require('./prayers.js');
const { t } = require('./locales');
const { sendIslamicEventIfDue } = require('./islamicEvents.js');

// Remembers the last notification sent to each channel, so the same prayer
// is never posted twice in one channel on the same day.
// Key: channel_id -> Value: "YYYY-MM-DD|prayerKey" (e.g. "2026-12-15|fajr")
const lastNotified = new Map();

const startNotifier = async (client) => {
    try {
        const data = await pool.query(`SELECT server_id, city, country, channel_id, notifications, language FROM servers`);
        const servers = data.rows;
        
        for (const server of servers) {

            if (!server.notifications) continue;

            const city = server.city;
            const country = server.country;
            const channelId = server.channel_id;

            const channel = await client.channels.fetch(channelId);

            const prayerTimes = await getPrayerTimes(city, country);
            const timezone = prayerTimes.timezone;

            const formatter = new Intl.DateTimeFormat('en-US', {
                timeZone: timezone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });

            const currentTime = formatter.formatToParts(new Date());

            const currentHrs = Number(
                currentTime.find(part => part.type === 'hour').value
            );

            const currentMin = Number(
                currentTime.find(part => part.type === 'minute').value
            );

            const timings = prayerTimes.timings;

            const hrs = timings.map(element =>
                parseInt(element[1].split(':')[0])
            );

            const min = timings.map(element =>
                parseInt(element[1].split(':')[1])
            );

            // Ramadan/Eid reminders and the Eid greeting, 15 minutes after Maghrib (index 5)
            await sendIslamicEventIfDue(channel, server.language, timings[5][1], timezone, currentHrs * 60 + currentMin);

            // prayerKey matches a key in locales/en.js and locales/ar.js
            let prayerKey;
            let emoji;

            switch (true) {
                case currentHrs === hrs[0] && currentMin === min[0]:
                    prayerKey = 'fajr';
                    emoji = '🌄';
                    break;

                case currentHrs === hrs[2] && currentMin === min[2]:
                    prayerKey = 'dhuhr';
                    emoji = '☀️';
                    break;

                case currentHrs === hrs[3] && currentMin === min[3]:
                    prayerKey = 'asr';
                    emoji = '☀️';
                    break;

                case currentHrs === hrs[5] && currentMin === min[5]:
                    prayerKey = 'maghrib';
                    emoji = '🌆';
                    break;

                case currentHrs === hrs[6] && currentMin === min[6]:
                    prayerKey = 'isha';
                    emoji = '🌃';
                    break;
            }

            if (!prayerKey) continue;

            const lang = server.language;
            const prayer = t(lang, prayerKey); // "Fajr" or "الفجر"
            const prayerName = t(lang, 'notifyTitle', { prayer }); // "Fajr Prayer" or "صلاة الفجر"
            const prayerDescription = `${emoji} ${t(lang, 'notifyDescription', { prayer })}`;

            // Today's date in the location's timezone ('en-CA' formats as YYYY-MM-DD)
            const today = new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(new Date());
            const notificationKey = `${today}|${prayerKey}`;

            // Already sent this prayer to this channel today -> skip
            if (lastNotified.get(channelId) === notificationKey) continue;

            // Record it before sending, so an overlapping tick can't send it again
            lastNotified.set(channelId, notificationKey);

            const embed = new EmbedBuilder()
                .setTitle(prayerName)
                .setDescription(prayerDescription)
                .setColor(0xEB0000)
                .setTimestamp();

            const message = await channel.send({
    content: `@everyone **${prayerName}**\n${prayerDescription}`,
    embeds: [embed],
    allowedMentions: {
        parse: ['everyone']
    }
});

            setTimeout(() => {
                message.delete().catch(console.error);
            }, 30000);
        }

    } catch (error) {
        console.error('Notifier error:', error);
    }
};

module.exports = { startNotifier };