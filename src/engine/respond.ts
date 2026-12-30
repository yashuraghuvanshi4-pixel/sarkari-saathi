import { findDistrict } from '../data/districts';
import { SCHEMES, SCHEME_BY_ID } from '../data/schemes';
import type { CitizenProfile, Language, ParsedQuery, Scheme, SchemeMatch } from '../types';
import { localized, rankSchemes } from './eligibility';
import { formatRupees } from './normalize';

export interface AssistantReply {
  text: string;
  schemeIds: string[];
}

type Script = 'hi' | 'en' | 'ur';

function scriptOf(lang: Language): Script {
  if (lang === 'en') return 'en';
  if (lang === 'urdu') return 'ur';
  return 'hi';
}

function schemeName(s: Scheme, script: Script): string {
  if (script === 'en') return s.name.en;
  if (script === 'ur') return `${s.name.en} (${s.name.hi})`;
  return s.name.hi;
}

function pick(script: Script, hi: string, en: string, ur: string): string {
  return script === 'en' ? en : script === 'ur' ? ur : hi;
}

function profileSummary(profile: CitizenProfile, script: Script): string {
  const parts: string[] = [];
  if (profile.age !== undefined) parts.push(pick(script, `${profile.age} वर्ष`, `age ${profile.age}`, `${profile.age} سال`));
  if (profile.gender) {
    const g = pick(
      script,
      { female: 'महिला', male: 'पुरुष', other: 'अन्य' }[profile.gender],
      profile.gender,
      { female: 'خاتون', male: 'مرد', other: 'دیگر' }[profile.gender],
    );
    parts.push(g);
  }
  if (profile.occupation) {
    const o = pick(
      script,
      {
        farmer: 'किसान', student: 'छात्र', informal_worker: 'असंगठित मज़दूर',
        salaried: 'नौकरीपेशा', business: 'व्यापारी', unemployed: 'बेरोज़गार',
        artisan: 'कारीगर', homemaker: 'गृहिणी',
      }[profile.occupation],
      profile.occupation.replace('_', ' '),
      {
        farmer: 'کسان', student: 'طالب علم', informal_worker: 'مزدور',
        salaried: 'ملازم', business: 'تاجر', unemployed: 'بے روزگار',
        artisan: 'دستکار', homemaker: 'گھریلو خاتون',
      }[profile.occupation],
    );
    parts.push(o);
  }
  if (profile.annualIncome !== undefined) {
    parts.push(pick(script, `आय ${formatRupees(profile.annualIncome)}`, `income ${formatRupees(profile.annualIncome)}`, `آمدنی ${formatRupees(profile.annualIncome)}`));
  }
  if (profile.landAcres !== undefined) {
    parts.push(pick(script, `${profile.landAcres} एकड़ भूमि`, `${profile.landAcres} acres`, `${profile.landAcres} ایکڑ زمین`));
  }
  if (profile.category) parts.push(profile.category.toUpperCase());
  return parts.join(', ');
}

function detailReply(scheme: Scheme, intent: ParsedQuery['intent'], script: Script, lang: Language): string {
  const name = schemeName(scheme, script);
  const benefit = localized(scheme.benefit, lang === 'en' ? 'en' : 'hi');
  if (intent === 'documents') {
    const docs = scheme.documents[lang === 'en' ? 'en' : 'hi'];
    return pick(
      script,
      `${name} के लिए मुख्य दस्तावेज़: ${docs.join(', ')}। आवेदन से पहले आधिकारिक पोर्टल (${scheme.officialUrl}) पर नवीनतम सूची अवश्य जाँचें।`,
      `Documents for ${name}: ${scheme.documents.en.join(', ')}. Please confirm the latest list on ${scheme.officialUrl}.`,
      `${name} کے لیے ضروری دستاویزات: ${scheme.documents.en.join(', ')}۔ تازہ ترین فہرست ${scheme.officialUrl} پر چیک کریں۔`,
    );
  }
  if (intent === 'apply') {
    const steps = scheme.steps[lang === 'en' ? 'en' : 'hi'];
    return pick(
      script,
      `${name} के आवेदन के Steps: 1) ${steps[0]} 2) ${steps[1]} ज़रूरी दस्तावेज़ और हेल्पलाइन ${scheme.helpline} नीचे दिए गए हैं।`,
      `How to apply for ${name}: 1) ${scheme.steps.en[0]} 2) ${scheme.steps.en[1]} Full steps and helpline ${scheme.helpline} are shown below.`,
      `${name} کے لیے درخواست: 1) ${scheme.steps.en[0]} 2) ${scheme.steps.en[1]} ہیلپ لائن: ${scheme.helpline}۔`,
    );
  }
  if (intent === 'helpline') {
    return pick(
      script,
      `${name} की हेल्पलाइन ${scheme.helpline} है। आधिकारिक पोर्टल: ${scheme.officialUrl}।`,
      `Helpline for ${name}: ${scheme.helpline}. Official portal: ${scheme.officialUrl}.`,
      `${name} کی ہیلپ لائن ${scheme.helpline} ہے۔ سرکاری پورٹل: ${scheme.officialUrl}۔`,
    );
  }
  return pick(
    script,
    `${name}: ${localized(scheme.summary, 'hi')} लाभ — ${benefit}। पात्रता: ${localized(scheme.criteria.description, 'hi')}`,
    `${name}: ${scheme.summary.en} Benefit — ${scheme.benefit.en}. Eligibility: ${scheme.criteria.description.en}`,
    `${name}: ${scheme.summary.en} فائدہ: ${scheme.benefit.en}۔ اہلیت: ${scheme.criteria.description.en}`,
  );
}

function recommendReply(
  matches: SchemeMatch[],
  profile: CitizenProfile,
  script: Script,
  lang: Language,
  preferredSchemeId?: string,
): string {
  const candidates = matches.filter((m) => m.status === 'eligible' || m.status === 'likely');
  const preferred = preferredSchemeId
    ? candidates.filter((m) => m.scheme.id === preferredSchemeId)
    : [];
  const top = [...preferred, ...candidates.filter((m) => !preferred.includes(m))].slice(0, 4);
  const summary = profileSummary(profile, script);

  if (top.length === 0) {
    const blocked = matches.find((m) => m.status === 'not_eligible' && m.unmet.length > 0);
    const reason = blocked ? localized(blocked.unmet[0], lang === 'en' ? 'en' : 'hi') : '';
    return pick(
      script,
      `${summary ? `आपकी जानकारी (${summary}) के अनुसार` : 'दी गई जानकारी के अनुसार'} अभी कोई योजना स्पष्ट रूप से मेल नहीं खाती।${reason ? ` कारण: ${reason}।` : ''} आय, आयु, व्यवसाय या जाति/वर्ग की जानकारी भरकर दोबारा जाँचें — ऊपर दिए फ़ॉर्म से सटीक परिणाम मिलेगा।`,
      `${summary ? `Based on your details (${summary}), ` : 'Based on the information provided, '}no scheme is a clear match yet.${reason ? ` Reason: ${reason}.` : ''} Add income, age, occupation or category above and try again.`,
      `${summary ? `آپ کی معلومات (${summary}) کے مطابق` : 'دی گئی معلومات کے مطابق'} ابھی کوئی اسکیم واضح طور پر میل نہیں کھاتی۔${reason ? ` وجہ: ${reason}۔` : ''} اوپر فارم میں آمدنی، عمر یا پیشہ درج کر کے دوبارہ کوشش کریں۔`,
    );
  }

  const names = top.map((m) => schemeName(m.scheme, script)).join(' • ');
  const prefix = pick(
    script,
    summary ? `आपकी जानकारी (${summary}) के आधार पर आपके लिए ये योजनाएँ मेल खाती हैं:` : 'आपके लिए ये योजनाएँ मेल खाती हैं:',
    summary ? `Based on your details (${summary}), these schemes may fit you:` : 'These schemes may fit you:',
    summary ? `آپ کی معلومات (${summary}) کے مطابق یہ اسکیمیں آپ کے لیے موزوں ہیں:` : 'یہ اسکیمیں آپ کے لیے موزوں ہیں:',
  );
  const first = top[0];
  const reason = first.matched.length ? localized(first.matched[0], lang === 'en' ? 'en' : 'hi') : '';
  return pick(
    script,
    `${prefix} ${names}। सबसे उपयुक्त: ${schemeName(first.scheme, script)} — ${localized(first.scheme.benefit, 'hi')}${reason ? ` (${reason})` : ''}। दस्तावेज़ व आवेदन की विधि नीचे कार्ड में देखें; अंतिम पुष्टि आधिकारिक पोर्टल पर करें।`,
    `${prefix} ${names}. Top match: ${first.scheme.name.en} — ${first.scheme.benefit.en}${reason ? ` (${reason})` : ''}. See documents and application steps in the cards below; verify on the official portal.`,
    `${prefix} ${names}. سب سے موزوں: ${first.scheme.name.en} — ${first.scheme.benefit.en}۔ تفصیلات نیچے دی گئی ہیں اور حتمی تصدیق سرکاری پورٹل پر کریں۔`,
  );
}

export function generateReply(parsed: ParsedQuery, profile: CitizenProfile, lang: Language): AssistantReply {
  const script = scriptOf(lang);

  if (parsed.intent === 'greeting') {
    return {
      text: pick(
        script,
        'नमस्ते! मैं सरकारी साथी हूँ। बताइए आपकी उम्र, आय, व्यवसाय या ज़िला — मैं हिन्दी/अवधी/भोजपुरी/उर्दू में आपके लिए सटीक सरकारी योजनाएँ खोज दूँगा।',
        'Hello! I am Sarkari Saathi. Share your age, income, occupation or district and I will find the right government schemes for you.',
        'السلام علیکم! میں سرکاری ساتھی ہوں۔ اپنی عمر، آمدنی، پیشہ یا ضلع بتائیں، میں آپ کے لیے درست سرکاری اسکیمیں تلاش کروں گا۔',
      ),
      schemeIds: [],
    };
  }

  if (parsed.intent === 'district' && parsed.district) {
    const d = findDistrict(parsed.district);
    if (d) {
      return {
        text: pick(
          script,
          `${d.name} ज़िला ${d.region} क्षेत्र में आता है। यहाँ की प्रमुख बोली ${d.dialect} है और प्रमुख हस्तकला/ODOP: ${d.odop}। अब बताइए आपकी उम्र या व्यवसाय, मैं पात्र योजनाएँ बताऊँगा।`,
          `${d.name} is in the ${d.region} region. Local dialect: ${d.dialect}; signature craft / ODOP: ${d.odop}. Tell me your age or occupation to find schemes.`,
          `${d.name} ضلع ${d.region} علاقے میں ہے۔ مقامی بولی: ${d.dialect}؛ اہم دستکاری: ${d.odop}۔ اسکیمیں جاننے کے لیے اپنی عمر یا پیشہ بتائیں۔`,
        ),
        schemeIds: [],
      };
    }
  }

  const scheme = parsed.schemeId ? SCHEME_BY_ID[parsed.schemeId] : undefined;
  if (scheme && ['documents', 'apply', 'helpline', 'scheme_detail'].includes(parsed.intent)) {
    return { text: detailReply(scheme, parsed.intent, script, lang), schemeIds: [scheme.id] };
  }

  if (scheme && parsed.intent === 'find_schemes' && !Object.keys(parsed.profileUpdates).length) {
    return { text: detailReply(scheme, 'scheme_detail', script, lang), schemeIds: [scheme.id] };
  }

  if (parsed.intent === 'find_schemes' || (scheme && Object.keys(parsed.profileUpdates).length)) {
    const matches = rankSchemes(profile, SCHEMES, parsed.raw);
    const candidates = matches.filter((m) => m.status === 'eligible' || m.status === 'likely');
    const preferredSchemeId =
      scheme && candidates.some((m) => m.scheme.id === scheme.id) ? scheme.id : undefined;
    const schemeIds = [
      ...(preferredSchemeId ? [preferredSchemeId] : []),
      ...candidates.filter((m) => m.scheme.id !== preferredSchemeId).map((m) => m.scheme.id),
    ].slice(0, 4);

    if (scheme) {
      const target = matches.find((m) => m.scheme.id === scheme.id);
      const verdict = target
        ? pick(
            script,
            target.status === 'not_eligible'
              ? `${schemeName(scheme, script)} के लिए आप शायद पात्र नहीं हैं: ${target.unmet.length ? localized(target.unmet[0], 'hi') : localized(scheme.criteria.description, 'hi')}।`
              : `${schemeName(scheme, script)}: ${localized(scheme.benefit, 'hi')}।`,
            target.status === 'not_eligible'
              ? `You may not be eligible for ${scheme.name.en}: ${target.unmet[0]?.en ?? scheme.criteria.description.en}.`
              : `${scheme.name.en}: ${scheme.benefit.en}.`,
            `${scheme.name.en}: ${scheme.benefit.en}۔`,
          )
        : '';
      return {
        text: `${verdict} ${recommendReply(matches, profile, script, lang, preferredSchemeId)}`,
        schemeIds,
      };
    }
    return {
      text: recommendReply(matches, profile, script, lang),
      schemeIds,
    };
  }

  return {
    text: pick(
      script,
      'मुझे समझ नहीं आया। कृपया बताइए आपकी उम्र, वार्षिक आय, व्यवसाय या जिस योजना की जानकारी चाहिए — जैसे "मैं किसान हूँ, कौन सी योजना मिलेगी?" या "आयुष्मान भारत के दस्तावेज़"।',
      'I did not catch that. Try telling me your age, income, occupation, or a scheme name — e.g. "I am a farmer, which schemes apply?" or "Ayushman Bharat documents".',
      'مجھے سمجھ نہیں آیا۔ اپنی عمر، آمدنی، پیشہ یا اسکیم کا نام بتائیں، مثلاً "میں کسان ہوں، کون سی اسکیم ملے گی؟"',
    ),
    schemeIds: [],
  };
}
