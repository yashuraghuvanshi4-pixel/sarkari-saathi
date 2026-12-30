import { DISTRICTS, findDistrict } from '../data/districts';
import { SCHEMES } from '../data/schemes';
import type { Intent, ParsedQuery } from '../types';
import {
  normalizeText,
  parseAge,
  parseAmount,
  parseCategory,
  parseGender,
  parseOccupation,
} from './normalize';

const NORMALIZED_ALIASES = SCHEMES.flatMap((s) =>
  [s.name.hi, s.name.en, ...s.aliases].map((a) => ({
    id: s.id,
    alias: normalizeText(a),
  })),
).sort((a, b) => b.alias.length - a.alias.length);

const DISTRICT_LOOKUP = DISTRICTS.flatMap((d) =>
  [d.name, ...d.aliases].map((n) => ({ name: d.name, token: normalizeText(n) })),
).sort((a, b) => b.token.length - a.token.length);

const GREETING = /^(?:नमस्ते|नमस्कार|नमस्कारम्|हैलो|hello|hi|hey|सलाम|سلام|السلام علیکم|अभिवादन|good\s*(?:morning|afternoon|evening))[\s.!?]*$/;
const DOCUMENTS = /(दस्तावेज़|दस्तावेज|कागज़|कागज|कागजात|documents?|papers?|क्या चाहिए|क्या लगेगा|जरूरी|आवश्यक|دستاویز)/;
const APPLY = /(आवेदन|कैसे बन|कैसे कर|कैसे आवेदन|apply|registration|पंजीकरण|प्रक्रिया|process|بنیاد|درخواست)/;
const HELPLINE = /(हेल्पलाइन|helpline|फ़ोन|फोन|टोल फ्री|toll free|कॉल|call|contact|numbers?|نمبر)/;
const FIND_INTENT =
  /(योजना|योजनाएँ|योजनाओं|स्कीम|scheme|मिलेगी|मिलै|मिली|पात्र|eligible|eligibility|सहायता|लाभ|भत्ता|अनुदान|छात्रवृत्ति|scholarship|पेंशन|pension|लोन|loan|कर्ज|रोजगार|employment|benefit|اسکیم)/;

export function parseQuery(raw: string): ParsedQuery {
  const normalized = normalizeText(raw);
  const profileUpdates: ParsedQuery['profileUpdates'] = {};

  const age = parseAge(raw);
  const annualIncome = parseAmount(raw);
  const gender = parseGender(raw);
  const category = parseCategory(raw);
  const occupation = parseOccupation(raw);

  if (age !== undefined) profileUpdates.age = age;
  if (annualIncome !== undefined) profileUpdates.annualIncome = annualIncome;
  if (gender !== undefined) profileUpdates.gender = gender;
  if (category !== undefined) profileUpdates.category = category;
  if (occupation !== undefined) profileUpdates.occupation = occupation;

  const schemeHit = NORMALIZED_ALIASES.find(
    (entry) => entry.alias.length >= 3 && normalized.includes(entry.alias),
  );

  const districtHit = DISTRICT_LOOKUP.find(
    (entry) => entry.token.length >= 4 && normalized.includes(entry.token),
  );
  const district = districtHit ? findDistrict(districtHit.name)?.name : undefined;
  if (district) profileUpdates.district = district;

  const hasEntities = Object.keys(profileUpdates).length > 0;
  const hasFindIntent = FIND_INTENT.test(normalized);

  let intent: Intent;
  if (GREETING.test(normalized.trim())) {
    intent = 'greeting';
  } else if (schemeHit && DOCUMENTS.test(normalized)) {
    intent = 'documents';
  } else if (schemeHit && APPLY.test(normalized)) {
    intent = 'apply';
  } else if (schemeHit && HELPLINE.test(normalized)) {
    intent = 'helpline';
  } else if (schemeHit && !hasFindIntent && !hasEntities) {
    intent = 'scheme_detail';
  } else if (district && !hasEntities && !hasFindIntent && !schemeHit) {
    intent = 'district';
  } else if (hasEntities || hasFindIntent || schemeHit) {
    intent = 'find_schemes';
  } else {
    intent = 'unknown';
  }

  return {
    raw,
    normalized,
    intent,
    profileUpdates,
    schemeId: schemeHit?.id,
    district,
    keywords: normalized.split(' ').filter((w) => w.length > 2).slice(0, 12),
  };
}
