const en = require('./en');
const ar = require('./ar');

const languages = { en, ar };

// Right-to-left languages. Discord shows every message left-to-right, so
// punctuation at the end of an Arabic line (". :") jumps to the wrong side.
// An invisible Right-To-Left Mark (RLM) at the end of each line keeps it in place.
const rtlLanguages = new Set(['ar']);
const RLM = '‏';

// t('ar', 'locationSaved', { city: 'Cairo', country: 'Egypt' })
//   -> 'تم حفظ الموقع: Cairo، Egypt'
// Unknown language or missing key falls back to English, then to the key itself.
const t = (lang, key, vars = {}) => {
    const text = languages[lang]?.[key] ?? en[key] ?? key;

    // Replace each {name} with vars.name (left as-is if not given)
    const result = text.replace(/\{(\w+)\}/g, (match, name) => vars[name] ?? match);

    if (!rtlLanguages.has(lang)) return result;
    return result.split('\n').map(line => line + RLM).join('\n');
};

module.exports = { t, supportedLanguages: Object.keys(languages) };
