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

    // تذكير رمضان (قبل 30 و10 و3 أيام) - لهجة سعودية رسمية
    ramadanTitle: '🌙 رمضان قرّب!',
    ramadan30: 'باقي **شهر** على رمضان {year}',
    ramadan30Note: 'الله يبلّغنا وإياكم رمضان، ويعيننا على صيامه وقيامه 🤲',
    ramadan10: 'باقي **10 أيام** على رمضان {year}',
    ramadan10Note: 'وقت مناسب نرتّب فيه أوقاتنا للصيام والقيام وقراءة القرآن 📖',
    ramadan3: 'باقي **3 أيام** بس على رمضان {year}!',
    ramadan3Note: 'الله يبلّغنا وإياكم رمضان لا فاقدين ولا مفقودين 🤲',
    expectedStart: '📅 البداية المتوقعة: {date}',
    moonSighting: 'ممكن يختلف الموعد يوم حسب رؤية الهلال.',

    // تذكير العيد (قبل 3 أيام)
    fitrSoon: '🎉 باقي 3 أيام على عيد الفطر!',
    adhaSoon: '🐑 باقي 3 أيام على عيد الأضحى!',
    eidExpected: '📅 الموعد المتوقع: {date}',
    eidPrep: 'جهّزوا أنفسكم لصلاة العيد والتكبير ولمّة الأهل ✨',

    // تهنئة العيد (تُرسل باللغتين، العربية أولاً)
    eidFitr: 'عيد الفطر',
    eidAdha: 'عيد الأضحى',
    eidTitle: '{eid} مبارك',
    eidMubarak: 'عيدكم مبارك',
    eidGreetingHeading: '**عيدكم مبارك، وعساكم من عوّاده** 🤲',
    eidGreetingBody: 'تقبّل الله منا ومنكم صالح الأعمال، وكل عام وأنتم بخير. الله يعيده علينا وعليكم بالخير واليُمن والبركات {extra}',
    signature: '🤍 من أخوكم يوسف',

    // /nextramadan
    nextRamadanTitle: '🌙 رمضان القادم',
    nextRamadanBody: '**رمضان {year}**\n⏳ باقي **{days} يوم**\n📅 {date} (متوقع)',
    nextRamadanTomorrow: '**رمضان {year}**\n⏳ يبدأ **بكرة**!\n📅 {date} (متوقع)',
    ramadanNowTitle: '🌙 رمضان مبارك!',
    ramadanNowBody: 'اليوم **{day}** من رمضان {year}',
};
