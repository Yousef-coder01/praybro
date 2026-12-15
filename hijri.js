// Islamic calendar dates (Ramadan, Eid al-Fitr, Eid al-Adha) from the Aladhan API.
// Aladhan's default calendar is HJCoSA (High Judicial Council of Saudi Arabia).
// Real dates depend on moon sighting and can differ by a day in some countries.

const ALADHAN = 'https://api.aladhan.com/v1';

// Dates are handled as 'YYYY-MM-DD' strings; Aladhan uses 'DD-MM-YYYY'.
const toIso = (aladhanDate) => aladhanDate.split('-').reverse().join('-');
const toAladhan = (isoDate) => isoDate.split('-').reverse().join('-');

const fetchAladhan = async (path) => {
    const response = await fetch(`${ALADHAN}/${path}`);
    const json = await response.json();
    if (json.code !== 200) throw new Error(`Aladhan ${path} failed: ${json.status}`);
    return json.data;
};

// Remembers the events for one day, so the notifier (every minute) and /nextramadan
// don't call the API again: the dates only change once a year.
let cache = { day: null, events: [] };

// Ramadan, Eid al-Fitr and Eid al-Adha for this Hijri year and the next, sorted by date.
// Each event: { type: 'ramadan' | 'fitr' | 'adha', hijriYear: 1448, date: '2027-02-08' }
const getIslamicEvents = async () => {
    const today = new Date().toISOString().slice(0, 10);
    if (cache.day === today) return cache.events;

    const todayHijri = await fetchAladhan(`gToH/${toAladhan(today)}`);
    const year = Number(todayHijri.hijri.year);

    // [type, Hijri day, Hijri month]: 1 Ramadan, 1 Shawwal, 10 Dhu al-Hijjah
    const definitions = [['ramadan', '01', '09'], ['fitr', '01', '10'], ['adha', '10', '12']];

    const events = [];
    for (const hijriYear of [year, year + 1]) {
        for (const [type, day, month] of definitions) {
            const data = await fetchAladhan(`hToG/${day}-${month}-${hijriYear}`);
            events.push({ type, hijriYear, date: toIso(data.gregorian.date) });
        }
    }
    events.sort((a, b) => a.date.localeCompare(b.date));

    cache = { day: today, events };
    return events;
};

// Whole days from one 'YYYY-MM-DD' to another (negative if `to` is in the past)
const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86400000);

// '2027-02-08' -> 'Monday, 8 February 2027' or 'الاثنين، 8 فبراير 2027'
// 'ar-u-nu-latn' = Arabic words with normal 0-9 digits
const formatDate = (isoDate, lang) =>
    new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
    }).format(new Date(`${isoDate}T00:00:00Z`));

module.exports = { getIslamicEvents, daysBetween, formatDate };
