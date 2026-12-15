// Ramadan and Eid messages: reminders before Ramadan and Eid, the Eid greeting,
// and the /nextramadan countdown.
const { EmbedBuilder } = require('discord.js');
const { t } = require('./locales');
const { getIslamicEvents, daysBetween, formatDate } = require('./hijri.js');

// Event messages are sent this many minutes after Maghrib (after iftar in Ramadan,
// and not at the same moment as the Maghrib prayer reminder)
const MINUTES_AFTER_MAGHRIB = 15;

const COLORS = { ramadan: 0x8E44AD, eidSoon: 0x27AE60, eidGreeting: 0xF1C40F };
const DIVIDER = '🌙 ━━━━━━━ ✨ ━━━━━━━ 🌙';

// Remembers the last event sent to each channel: "YYYY-MM-DD|kind"
const lastEventSent = new Map();

// Which message (if any) is due on `localDate`:
//   30, 10 or 3 days before Ramadan, 3 days before an Eid, or the eve of an Eid
//   (the eve is the evening before the Eid date: last day of Ramadan / Day of Arafah)
const findDueEvent = (events, localDate) => {
    for (const event of events) {
        const days = daysBetween(localDate, event.date);

        if (event.type === 'ramadan' && [30, 10, 3].includes(days)) {
            return { kind: `ramadan${days}`, event };
        }
        if (event.type !== 'ramadan' && days === 3) return { kind: 'eidSoon', event };
        if (event.type !== 'ramadan' && days === 1) return { kind: 'eidEve', event };
    }
    return null;
};

// The message to send to Discord for a due event
const buildEventMessage = ({ kind, event }, lang) => {
    const date = formatDate(event.date, lang);
    const noPing = { parse: [] };

    if (kind.startsWith('ramadan')) {
        const embed = new EmbedBuilder()
            .setTitle(t(lang, 'ramadanTitle'))
            .setDescription(`${t(lang, kind, { year: event.hijriYear })}\n${t(lang, 'expectedStart', { date })}\n\n${t(lang, `${kind}Note`)}`)
            .setFooter({ text: t(lang, 'moonSighting') })
            .setColor(COLORS.ramadan);
        return { embeds: [embed], allowedMentions: noPing };
    }

    if (kind === 'eidSoon') {
        const embed = new EmbedBuilder()
            .setTitle(t(lang, event.type === 'fitr' ? 'fitrSoon' : 'adhaSoon'))
            .setDescription(`${t(lang, 'eidExpected', { date })}\n\n${t(lang, 'eidPrep')}`)
            .setFooter({ text: t(lang, 'moonSighting') })
            .setColor(COLORS.eidSoon);
        return { embeds: [embed], allowedMentions: noPing };
    }

    // kind === 'eidEve': the same bilingual greeting for every server, Arabic first
    const eidKey = event.type === 'fitr' ? 'eidFitr' : 'eidAdha';
    const extra = event.type === 'fitr' ? '🌙' : '🐑';
    const embed = new EmbedBuilder()
        .setTitle(`🎊 ${t('ar', 'eidTitle', { eid: t('ar', eidKey) })} | ${t('en', 'eidTitle', { eid: t('en', eidKey) })} 🎊`)
        .setDescription([
            DIVIDER,
            '',
            t('ar', 'eidGreetingHeading'),
            t('ar', 'eidGreetingBody', { extra }),
            '',
            '🎈 🎁 🍬 🕌 🍬 🎁 🎈',
            '',
            t('en', 'eidGreetingHeading'),
            t('en', 'eidGreetingBody', { extra }),
            '',
            DIVIDER,
            '',
            t('ar', 'signature'),
            t('en', 'signature'),
        ].join('\n'))
        .setFooter({ text: `🕌 PrayBro • ${t('en', eidKey)} ${event.hijriYear}` })
        .setColor(COLORS.eidGreeting);

    return {
        content: `@everyone 🎉✨ **${t('ar', 'eidMubarak')} | ${t('en', 'eidMubarak')}** ✨🎉`,
        embeds: [embed],
        allowedMentions: { parse: ['everyone'] },
    };
};

// Called by the notifier every minute for each server with notifications on.
// Sends a Ramadan/Eid message if it is Maghrib + 15 minutes and something is due today.
// Has its own try/catch so a problem here never stops the prayer reminders.
const sendIslamicEventIfDue = async (channel, lang, maghribTime, timezone, nowInMinutes) => {
    try {
        const [hrs, min] = maghribTime.split(':').map(Number);
        if (nowInMinutes !== hrs * 60 + min + MINUTES_AFTER_MAGHRIB) return;

        // Today's date in the server's city ('en-CA' formats as YYYY-MM-DD)
        const localDate = new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(new Date());

        const due = findDueEvent(await getIslamicEvents(), localDate);
        if (!due) return;

        const key = `${localDate}|${due.kind}`;
        if (lastEventSent.get(channel.id) === key) return;
        lastEventSent.set(channel.id, key);

        // Not deleted afterwards, unlike prayer reminders
        await channel.send(buildEventMessage(due, lang));
    } catch (error) {
        console.error('Islamic event error:', error);
    }
};

// Embed for /nextramadan: a countdown, or the current day while Ramadan is running
const buildNextRamadanEmbed = (events, today, lang) => {
    const embed = new EmbedBuilder().setColor(COLORS.ramadan).setFooter({ text: t(lang, 'moonSighting') });

    // During Ramadan: from 1 Ramadan up to the day before Eid al-Fitr
    const current = events.find(e => e.type === 'ramadan' && daysBetween(e.date, today) >= 0);
    const fitr = current && events.find(e => e.type === 'fitr' && e.hijriYear === current.hijriYear);
    if (current && fitr && daysBetween(today, fitr.date) > 0) {
        const day = daysBetween(current.date, today) + 1;
        return embed
            .setTitle(t(lang, 'ramadanNowTitle'))
            .setDescription(t(lang, 'ramadanNowBody', { day, year: current.hijriYear }));
    }

    const next = events.find(e => e.type === 'ramadan' && daysBetween(today, e.date) > 0);
    const days = daysBetween(today, next.date);
    return embed
        .setTitle(t(lang, 'nextRamadanTitle'))
        .setDescription(t(lang, days === 1 ? 'nextRamadanTomorrow' : 'nextRamadanBody', {
            year: next.hijriYear, days, date: formatDate(next.date, lang),
        }));
};

module.exports = { sendIslamicEventIfDue, findDueEvent, buildEventMessage, buildNextRamadanEmbed, MINUTES_AFTER_MAGHRIB };
