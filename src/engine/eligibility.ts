import type { CitizenProfile, Language, LocalizedText, Scheme, SchemeMatch } from '../types';
import { formatRupees, normalizeText } from './normalize';

const t = (en: string, hi: string): LocalizedText => ({ en, hi });

/**
 * Deterministic, explainable rule engine.
 * Each criterion is checked only when the citizen supplied that field;
 * missing fields lower confidence instead of silently assuming eligibility.
 */
export function evaluateScheme(scheme: Scheme, profile: CitizenProfile): SchemeMatch {
  const c = scheme.criteria;
  const matched: LocalizedText[] = [];
  const unmet: LocalizedText[] = [];
  const missingInfo: LocalizedText[] = [];

  if (c.anyOf) {
    const values: string[] = [];
    if (profile.gender === 'female') values.push('female');
    if (profile.category) values.push(profile.category);
    if (values.length === 0) {
      missingInfo.push(t('Category or gender needed', 'वर्ग या लिंग की जानकारी आवश्यक'));
    } else if (values.some((v) => c.anyOf?.includes(v as 'female' | 'sc' | 'st'))) {
      matched.push(t('Priority category / woman entrepreneur', 'आरक्षित वर्ग / महिला उद्यमी'));
    } else {
      unmet.push(t('For SC/ST or women entrepreneurs only', 'केवल SC/ST या महिला उद्यमियों के लिए'));
    }
  }

  if (c.genders) {
    if (!profile.gender) {
      missingInfo.push(t('Gender needed', 'लिंग की जानकारी आवश्यक'));
    } else if (c.genders.includes(profile.gender)) {
      matched.push(t('Gender criteria met', 'लिंग मानदंड पूरा'));
    } else {
      unmet.push(t('Gender criteria not met', 'लिंग मानदंड पूरा नहीं'));
    }
  }

  if (c.categories) {
    if (!profile.category) {
      missingInfo.push(t('Category needed', 'वर्ग की जानकारी आवश्यक'));
    } else if (c.categories.includes(profile.category)) {
      matched.push(t('Category criteria met', 'वर्ग मानदंड पूरा'));
    } else {
      unmet.push(t('Category criteria not met', 'वर्ग मानदंड पूरा नहीं'));
    }
  }

  if (c.minAge !== undefined) {
    if (profile.age === undefined) {
      missingInfo.push(t('Age needed', 'आयु की जानकारी आवश्यक'));
    } else if (profile.age >= c.minAge) {
      matched.push(t(`Age ${profile.age} is ${c.minAge}+`, `आयु ${profile.age} वर्ष (${c.minAge}+)`));
    } else {
      unmet.push(t(`Must be at least ${c.minAge} years old`, `कम से कम ${c.minAge} वर्ष की आयु आवश्यक`));
    }
  }

  if (c.ageRange) {
    if (profile.age === undefined) {
      missingInfo.push(t('Age needed', 'आयु की जानकारी आवश्यक'));
    } else if (profile.age >= c.ageRange[0] && profile.age <= c.ageRange[1]) {
      matched.push(t(`Age ${profile.age} is within ${c.ageRange[0]}–${c.ageRange[1]}`, `आयु ${profile.age} वर्ष (${c.ageRange[0]}–${c.ageRange[1]}) के भीतर`));
    } else {
      unmet.push(
        t(`Age must be ${c.ageRange[0]}–${c.ageRange[1]}`, `आयु ${c.ageRange[0]}–${c.ageRange[1]} वर्ष होनी चाहिए`),
      );
    }
  }

  if (c.maxAnnualIncome !== undefined) {
    if (profile.annualIncome === undefined) {
      missingInfo.push(t('Annual income needed', 'वार्षिक आय की जानकारी आवश्यक'));
    } else if (profile.annualIncome <= c.maxAnnualIncome) {
      matched.push(t(`Income within ${formatRupees(c.maxAnnualIncome)} limit`, `आय ${formatRupees(c.maxAnnualIncome)} की सीमा के भीतर`));
    } else {
      unmet.push(t(`Income exceeds ${formatRupees(c.maxAnnualIncome)} limit`, `आय ${formatRupees(c.maxAnnualIncome)} से अधिक`));
    }
  }

  if (c.occupations) {
    if (!profile.occupation) {
      missingInfo.push(t('Occupation needed', 'व्यवसाय की जानकारी आवश्यक'));
    } else if (c.occupations.includes(profile.occupation)) {
      matched.push(t('Occupation criteria met', 'व्यवसाय मानदंड पूरा'));
    } else {
      unmet.push(t('Occupation does not match this scheme', 'व्यवसाय इस योजना से मेल नहीं खाता'));
    }
  }

  if (c.minLandAcres !== undefined || c.maxLandAcres !== undefined) {
    if (profile.landAcres === undefined) {
      if (profile.occupation !== 'farmer') {
        missingInfo.push(t('Landholding details needed', 'भूमि / खतौनी विवरण आवश्यक'));
      } else {
        matched.push(t('Farmer profile matches', 'किसान प्रोफ़ाइल मेल खाती है'));
      }
    } else {
      const belowMin = c.minLandAcres !== undefined && profile.landAcres < c.minLandAcres;
      const aboveMax = c.maxLandAcres !== undefined && profile.landAcres > c.maxLandAcres;
      if (belowMin) unmet.push(t('Cultivable land required', 'कृषि योग्य भूमि आवश्यक'));
      else if (aboveMax) unmet.push(t('Landholding exceeds scheme limit', 'भूमि सीमा से अधिक'));
      else matched.push(t('Landholding criteria met', 'भूमि मानदंड पूरा'));
    }
  }

  if (c.requiresAadhaar && profile.hasAadhaar === false) {
    unmet.push(t('Aadhaar required', 'आधार कार्ड आवश्यक'));
  }
  if (c.requiresBankAccount && profile.hasBankAccount === false) {
    unmet.push(t('Bank account required', 'बैंक खाता आवश्यक'));
  }

  const suppliedAny = Object.values(profile).some(
    (v) => v !== undefined && v !== '' && v !== 'Uttar Pradesh',
  );

  let status: SchemeMatch['status'];
  if (unmet.length > 0) status = 'not_eligible';
  else if (matched.length > 0 && missingInfo.length === 0) status = 'eligible';
  else if (matched.length > 0) status = 'likely';
  else if (!suppliedAny) status = 'unknown';
  else status = 'likely';

  const score = Math.max(
    0,
    Math.min(100, 55 + matched.length * 12 - unmet.length * 45 - missingInfo.length * 5),
  );

  return { scheme, status, score, matched, unmet, missingInfo };
}

/** Domain-term affinity so an explicit mention ("पेंशन", "छात्रवृत्ति") ranks relevant schemes first. */
function queryAffinity(scheme: Scheme, normalizedQuery: string): number {
  if (!normalizedQuery) return 0;
  const queryWords = new Set(
    normalizedQuery
      .split(/[\s,./-]+/)
      .filter((w) => /[\p{L}\p{N}]/u.test(w) && w.length >= 4),
  );
  if (queryWords.size === 0) return 0;
  const terms = [scheme.name.hi, scheme.name.en, ...scheme.aliases, ...scheme.tags]
    .map((t) => normalizeText(t))
    .filter(Boolean);
  const shared = new Set<string>();
  for (const word of queryWords) {
    if (terms.some((term) => term.includes(word))) shared.add(word);
  }
  return Math.min(40, shared.size * 10);
}

export function rankSchemes(profile: CitizenProfile, schemes: Scheme[], query = ''): SchemeMatch[] {
  const order: Record<SchemeMatch['status'], number> = {
    eligible: 0,
    likely: 1,
    unknown: 2,
    not_eligible: 3,
  };
  const normalizedQuery = normalizeText(query);
  return schemes
    .map((s) => ({
      match: evaluateScheme(s, profile),
      weight: queryAffinity(s, normalizedQuery),
    }))
    .sort(
      (a, b) =>
        order[a.match.status] - order[b.match.status] ||
        b.match.score + b.weight - (a.match.score + a.weight),
    )
    .map((item) => item.match);
}

export function localized(text: LocalizedText, lang: Language): string {
  return lang === 'en' ? text.en : text.hi;
}
