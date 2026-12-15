// English text for every message the bot sends.
// Each key must also exist in ar.js. Text inside {braces} is filled in by t().
module.exports = {
    // Prayer names
    fajr: 'Fajr',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha',

    // Embeds
    prayerTimesTitle: 'Prayer Times',
    nextPrayerTitle: 'Next Prayer',
    tomorrow: 'tomorrow',
    notifyTitle: '{prayer} Prayer',
    notifyDescription: 'Time for {prayer}!',

    // Command replies
    userNotFound: 'No location saved. Use /setlocation to set your country and city.',
    locationSaved: 'Location saved: {city}, {country}',
    notAServer: 'Not a server. Please use this command on a server.',
    serverLocationNotSet: 'This channel has no location yet. Use /setserverlocation first.',
    notificationsOn: 'Notifications are on',
    notificationsOff: 'Notifications are off',
    languageSet: 'Language set to English',
    serverLanguageSet: 'Server language set to English',
    noPermission: 'You need the "Manage Server" permission to change the server language.',
    error: 'Something went wrong',

    // Ramadan reminders (30, 10 and 3 days before)
    ramadanTitle: '🌙 Ramadan is coming!',
    ramadan30: 'Only **30 days** until Ramadan {year} begins.',
    ramadan30Note: 'A month to prepare your heart, your intentions and your routine. 🤲',
    ramadan10: 'Only **10 days** until Ramadan {year} begins.',
    ramadan10Note: 'Ten days left: a good time to plan your fasting, prayers and Quran reading. 📖',
    ramadan3: 'Just **3 days** to go until Ramadan {year}!',
    ramadan3Note: 'May Allah allow us all to reach Ramadan. 🤲',
    expectedStart: '📅 Expected start: {date}',
    moonSighting: 'The date may shift by one day depending on the moon sighting.',

    // Eid reminders (3 days before)
    fitrSoon: '🎉 Eid al-Fitr is in 3 days!',
    adhaSoon: '🐑 Eid al-Adha is in 3 days!',
    eidExpected: '📅 Expected: {date}',
    eidPrep: 'Get ready for Eid prayer, takbeer and time with family. ✨',

    // Eid greeting (sent in both languages)
    eidFitr: 'Eid al-Fitr',
    eidAdha: 'Eid al-Adha',
    eidTitle: '{eid} Mubarak',
    eidMubarak: 'Eid Mubarak',
    eidGreetingHeading: '**Eid Mubarak!** 🤲',
    eidGreetingBody: 'May Allah accept from us and from you. Wishing you and your family a blessed Eid full of joy, peace and barakah. {extra}',
    signature: '🤍 From your brother, Yousef_7m',

    // /nextramadan
    nextRamadanTitle: '🌙 Next Ramadan',
    nextRamadanBody: '**Ramadan {year}**\n⏳ **{days} days** left\n📅 {date} (expected)',
    nextRamadanTomorrow: '**Ramadan {year}**\n⏳ Starts **tomorrow**!\n📅 {date} (expected)',
    ramadanNowTitle: '🌙 Ramadan Mubarak!',
    ramadanNowBody: 'Today is day **{day}** of Ramadan {year}.',
};
