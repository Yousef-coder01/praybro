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
};
