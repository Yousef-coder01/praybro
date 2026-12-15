// Arabic text. Keys must match en.js exactly.
module.exports = {
    // أسماء الصلوات
    fajr: 'الفجر',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',

    // Embeds
    prayerTimesTitle: 'مواقيت الصلاة',
    nextPrayerTitle: 'الصلاة القادمة',
    tomorrow: 'غدًا',
    notifyTitle: 'صلاة {prayer}',
    notifyDescription: 'حان الآن موعد صلاة {prayer}',

    // ردود الأوامر
    // Commands go on their own line: inside an Arabic sentence the "/" jumps to the wrong side
    userNotFound: 'لم يتم حفظ موقعك. استخدم هذا الأمر لتحديد الدولة والمدينة:\n/setlocation',
    // City/country stay in English letters, so they go on their own line
    // with an English comma; mixing them into the Arabic sentence breaks the order.
    locationSaved: 'تم حفظ الموقع\n📍 {city}, {country}',
    notAServer: 'هذا الأمر يعمل داخل السيرفرات فقط.',
    serverLocationNotSet: 'لم يتم تحديد موقع لهذه القناة بعد. استخدم هذا الأمر أولاً:\n/setserverlocation',
    notificationsOn: 'تم تشغيل الإشعارات',
    notificationsOff: 'تم إيقاف الإشعارات',
    languageSet: 'تم تغيير اللغة إلى العربية',
    serverLanguageSet: 'تم تغيير لغة السيرفر إلى العربية',
    noPermission: 'تحتاج إلى صلاحية إدارة السيرفر لتغيير لغة السيرفر.',
    error: 'حدث خطأ ما',
};
