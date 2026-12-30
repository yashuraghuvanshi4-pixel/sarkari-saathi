import type { CitizenProfile, Gender, Category, Occupation } from '../types';

const DEVANAGARI_DIGITS = '०१२३४५६७८९';
const URDU_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

const WORD_NUMBERS: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  twelve: 12, fifteen: 15, twenty: 20, twentyfive: 25, thirty: 30, forty: 40, fifty: 50,
  एक: 1, दो: 2, तीन: 3, चार: 4, पाँच: 5, पाच: 5, छह: 6, सात: 7, आठ: 8, नौ: 9, दस: 10,
  बारह: 12, पंद्रह: 15, बीस: 20, पच्चीस: 25, तीस: 30, चालीस: 40, पचास: 50,
  ایک: 1, دو: 2, تین: 3, چار: 4, پانچ: 5, دس: 10, بیس: 20, پچاس: 50,
};

/** Normalizes Devanagari/Urdu digits, punctuation and spacing for matching. */
export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(URDU_DIGITS.indexOf(d)))
    .replace(/\u093C/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\s₹.,/-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Parses money expressions such as "2 लाख", "2.5 lakh", "₹2,00,000", "دو لاکھ". */
export function parseAmount(raw: string): number | undefined {
  const s = normalizeText(raw);
  const unitPattern =
    '(?:(\\d+(?:\\.\\d+)?)|(' + Object.keys(WORD_NUMBERS).join('|') + '))\\s*';

  const crore = s.match(new RegExp(unitPattern + '(?:crore|करोड़|करोड|کروڑ)', 'i'));
  if (crore) return Math.round((crore[1] ? Number(crore[1]) : WORD_NUMBERS[crore[2]]) * 10000000);

  const lakh = s.match(new RegExp(unitPattern + '(?:lakhs?|lacs?|लाख|लाखों|لاکھ)', 'i'));
  if (lakh) return Math.round((lakh[1] ? Number(lakh[1]) : WORD_NUMBERS[lakh[2]]) * 100000);

  const thousand = s.match(new RegExp(unitPattern + '(?:thousands?|hazaar|हज़ार|हजार|ہزار)', 'i'));
  if (thousand) return Math.round((thousand[1] ? Number(thousand[1]) : WORD_NUMBERS[thousand[2]]) * 1000);

  const rupees = s.match(/(?:₹|rs\.?|रुपये|rupees)?\s*(\d[\d,]{2,})/);
  if (rupees) {
    const n = Number(rupees[1].replace(/,/g, ''));
    if (n >= 500 && n <= 100000000) return n;
  }
  return undefined;
}

/** Parses age mentions like "25 साल", "age 25", "25-year-old", "عمر 25". */
export function parseAge(raw: string): number | undefined {
  const s = normalizeText(raw);
  const patterns = [
    /(\d{1,3})\s*(?:साल|साली|वर्ष|varsh|years?|yrs?|سال)/,
    /(?:age|आयु|उम्र|عمر|vayu)\s*(?:of|है|हूँ|हoon|is)?\s*(\d{1,3})/,
    /(\d{1,3})[-\s]?year[-\s]?old/,
  ];
  for (const p of patterns) {
    const m = s.match(p);
    if (m) {
      const n = Number(m[1]);
      if (n > 0 && n <= 120) return n;
    }
  }
  return undefined;
}

export function parseGender(raw: string): Gender | undefined {
  const s = normalizeText(raw);
  if (/(महिला|महिलाएँ|बेटी|लड़की|विधवा|वुमन|aurat|female|woman|women|widow|ladki|بچی|عورت|خاتون|girl|بيوه)/.test(s)) return 'female';
  if (/(पुरुष|आदमी|लड़का|male|man|boys?|مرد)/.test(s)) return 'male';
  return undefined;
}

export function parseCategory(raw: string): Category | undefined {
  const s = normalizeText(raw);
  if (/\b(?:sc|dalit|दलित|अनुसूचित जाति|دلت)\b/.test(s)) return 'sc';
  if (/\b(?:st|tribal|आदिवासी|अनुसूचित जनजाति|قبائلی)\b/.test(s)) return 'st';
  if (/\b(?:obc|ओबीसी|पिछड़ा)\b/.test(s)) return 'obc';
  if (/\b(?:ews|आर्थिक रूप से कमजोर|economicall?y weaker)\b/.test(s)) return 'ews';
  if (/\b(?:general|सामान्य|عام)\b/.test(s)) return 'general';
  return undefined;
}

export function parseOccupation(raw: string): Occupation | undefined {
  const s = normalizeText(raw);
  if (/(किसान|कृषक|खेती|किसानी|farmer|farming|kisan|کسان)/.test(s)) return 'farmer';
  if (/(छात्र|छात्रा|विद्यार्थी|student|پڑھنے والا|studying|padhai|पढ़ाई)/.test(s)) return 'student';
  if (/(कारीगर|बुनकर|हस्तकला|artisan|craft|weaver|odop|دستکار)/.test(s)) return 'artisan';
  if (/(मज़दूर|मजदूर|श्रमिक|असंगठित|worker|labour|labor|مزدور)/.test(s)) return 'informal_worker';
  if (/(व्यापारी|दुकानदार|business|udyogi| entrepreneur|ताजर)/.test(s)) return 'business';
  if (/(नौकरी|सरकारी नौकरी|salaried|job holder|ملازم)/.test(s)) return 'salaried';
  if (/(गृहिणी|homemaker|housewife|گھریلو)/.test(s)) return 'homemaker';
  if (/(बेरोज़गार|बेरोजगार|unemployed|بے روزگار)/.test(s)) return 'unemployed';
  return undefined;
}

export function formatRupees(amount: number): string {
  if (amount >= 10000000) return `${(amount / 10000000).toFixed(amount % 10000000 ? 1 : 0)} करोड़`;
  if (amount >= 100000) return `${(amount / 100000).toFixed(amount % 100000 ? 1 : 0)} लाख`;
  if (amount >= 1000) return `${(amount / 1000).toFixed(amount % 1000 ? 1 : 0)} हज़ार`;
  return `₹${amount}`;
}

export function emptyProfile(): CitizenProfile {
  return { state: 'Uttar Pradesh', district: 'Lucknow' };
}

export function mergeProfile(base: CitizenProfile, updates: Partial<CitizenProfile>): CitizenProfile {
  return { ...base, ...updates };
}
