import type { Language } from '../types';

export const LANGUAGES: { code: Language; native: string; english: string; speechLocale: string }[] = [
  { code: 'hi', native: 'हिन्दी', english: 'Hindi', speechLocale: 'hi-IN' },
  { code: 'awadhi', native: 'अवधी', english: 'Awadhi', speechLocale: 'hi-IN' },
  { code: 'bhojpuri', native: 'भोजपुरी', english: 'Bhojpuri', speechLocale: 'hi-IN' },
  { code: 'urdu', native: 'اردو', english: 'Urdu', speechLocale: 'ur-IN' },
  { code: 'en', native: 'English', english: 'English', speechLocale: 'en-IN' },
];

export interface UiStrings {
  badge: string;
  title: string;
  subtitle: string;
  voiceHint: string;
  listen: string;
  listening: string;
  speak: string;
  stopSpeaking: string;
  askPlaceholder: string;
  send: string;
  tryAsking: string;
  profileTitle: string;
  profileSubtitle: string;
  age: string;
  gender: string;
  income: string;
  category: string;
  occupation: string;
  land: string;
  district: string;
  aadhaar: string;
  bank: string;
  female: string;
  male: string;
  other: string;
  general: string;
  obc: string;
  sc: string;
  st: string;
  ews: string;
  farmer: string;
  student: string;
  informal_worker: string;
  salaried: string;
  business: string;
  unemployed: string;
  artisan: string;
  homemaker: string;
  yes: string;
  no: string;
  findSchemes: string;
  reset: string;
  matched: string;
  likely: string;
  notEligible: string;
  unknown: string;
  benefits: string;
  eligibility: string;
  documents: string;
  howToApply: string;
  officialPortal: string;
  helpline: string;
  verifyNote: string;
  districtExplorer: string;
  districtSubtitle: string;
  searchDistrict: string;
  allRegions: string;
  signatureCraft: string;
  dialect: string;
  region: string;
  chatTitle: string;
  chatSubtitle: string;
  chatIntro: string;
  groundedNote: string;
  footerNote: string;
  offlineReady: string;
  profileSaved: string;
  voiceUnsupported: string;
  samplePrompts: string[];
}

const hi: UiStrings = {
  badge: 'AI FOR BHARAT • उत्तर प्रदेश',
  title: 'सरकारी साथी',
  subtitle: 'बोलीये, योजना मिलेगी — आपकी भाषा में सरकारी योजनाओं का सहायक',
  voiceHint: 'माइक दबाएँ और हिन्दी, अवधी, भोजपुरी, उर्दू या हिंग्लिश में पूछें',
  listen: 'बोलकर पूछें',
  listening: 'सुन रहा हूँ... बोलिए',
  speak: 'जवाब सुनें',
  stopSpeaking: 'रोकें',
  askPlaceholder: 'जैसे: "मैं किसान हूँ, 2 लाख आय है, कौन सी योजना मिलेगी?"',
  send: 'पूछें',
  tryAsking: 'इसे आज़माएँ',
  profileTitle: 'आपकी जानकारी (पात्रता जाँच)',
  profileSubtitle: 'विवरण भरें, हम आपके लिए सटीक योजनाएँ चुनेंगे',
  age: 'आयु (वर्ष)',
  gender: 'लिंग',
  income: 'वार्षिक आय (₹)',
  category: 'वर्ग',
  occupation: 'व्यवसाय',
  land: 'भूमि (एकड़)',
  district: 'ज़िला',
  aadhaar: 'आधार कार्ड है?',
  bank: 'बैंक खाता है?',
  female: 'महिला',
  male: 'पुरुष',
  other: 'अन्य',
  general: 'सामान्य',
  obc: 'OBC',
  sc: 'SC',
  st: 'ST',
  ews: 'EWS',
  farmer: 'किसान',
  student: 'छात्र / छात्रा',
  informal_worker: 'असंगठित मज़दूर',
  salaried: 'नौकरीपेशा',
  business: 'व्यापारी',
  unemployed: 'बेरोज़गार',
  artisan: 'कारीगर',
  homemaker: 'गृहिणी',
  yes: 'हाँ',
  no: 'नहीं',
  findSchemes: 'मेरे लिए योजनाएँ खोजें',
  reset: 'रीसेट',
  matched: 'पात्र',
  likely: 'संभवतः पात्र',
  notEligible: 'इस योजना के पात्र नहीं',
  unknown: 'जाँच हेतु जानकारी अपूर्ण',
  benefits: 'लाभ',
  eligibility: 'पात्रता',
  documents: 'आवश्यक दस्तावेज़',
  howToApply: 'आवेदन कैसे करें',
  officialPortal: 'आधिकारिक पोर्टल',
  helpline: 'हेल्पलाइन',
  verifyNote: 'लाभ व पात्रता की अंतिम पुष्टि हमेशा आधिकारिक पोर्टल पर करें।',
  districtExplorer: '75 ज़िले • एक साथ',
  districtSubtitle: 'अपना ज़िला चुनें — क्षेत्र, बोली और यहाँ की प्रमुख हस्तकला जानें',
  searchDistrict: 'ज़िला खोजें (जैसे लखनऊ, बनारस, नोएडा)',
  allRegions: 'सभी क्षेत्र',
  signatureCraft: 'प्रमुख हस्तकला / ODOP',
  dialect: 'क्षेत्रीय बोली',
  region: 'क्षेत्र',
  chatTitle: 'सहायक से बात करें',
  chatSubtitle: 'वॉइस या टेक्स्ट — दोनों चलते हैं',
  chatIntro: 'नमस्ते! मैं सरकारी साथी हूँ। बताइए आप कौन हैं और किस मदद की तलाश में हैं? मैं केवल आधिकारिक योजनाओं की जानकारी दूँगा।',
  groundedNote: 'यह सहायक केवल संकलित आधिकारिक योजना डेटा से उत्तर देता है — कोई मनगढ़ंत जानकारी नहीं।',
  footerNote: 'हैक उत्तर प्रदेश 2026 • AI for Bharat & Vernacular Tech • Riwa Creatives',
  offlineReady: 'ऑफ़लाइन तैयार',
  profileSaved: 'आपकी जानकारी इस डिवाइस पर सुरक्षित रहती है',
  voiceUnsupported: 'इस ब्राउज़र में वॉइस उपलब्ध नहीं है — टेक्स्ट में पूछें।',
  samplePrompts: [
    'मैं किसान हूँ, 2 लाख सालाना आय है, कौन सी योजना मिलेगी?',
    '25 साल की महिला छात्रा हूँ, छात्रवृत्ति बताओ',
    'आयुष्मान भारत के लिए कौन से दस्तावेज़ चाहिए?',
    'लखनऊ में कौन सी योजना है?',
  ],
};

const awadhi: UiStrings = {
  ...hi,
  badge: 'AI FOR BHARAT • अवध क्षेत्र',
  subtitle: 'बोलूँ, योजना मिलै — अपनी अवधी भाषा में सरकारी योजनानि सहायक',
  voiceHint: 'माइक दबावै और अवधी, हिन्दी या हिंग्लिश में पूछै',
  listen: 'बोलकै पूछें',
  listening: 'सुन रहूँ... बोलिए',
  askPlaceholder: 'जैसे: "हम किसान हों, 2 लाख आय हो, कौन-सी योजना मिलै?"',
  send: 'पूछैं',
  profileTitle: 'आपकी जानकारी (पात्रता जाँच)',
  findSchemes: 'हमरे लायक योजनाएँ खोजैं',
  chatIntro: 'नमस्कार! मैं सरकारी साथी हूँ। बताइए आप कौन हैं और कइसर मदद चाहिए?',
  samplePrompts: [
    'हम किसान हों, खतौनी है, कौन-सी योजना मिलै?',
    '25 साल की बेटी पढ़ै है, छात्रवृत्ति बतावै',
    'आयुष्मान कार्ड बनावै के दस्तावेज़ क्या चाहिए?',
    'अवध क्षेत्र के कौन-से ज़िले हैं?',
  ],
};

const bhojpuri: UiStrings = {
  ...hi,
  badge: 'AI FOR BHARAT • पूर्वांचल',
  subtitle: 'बोलूँ, योजना मिली — अपनी भोजपुरी में सरकारी योजना के सहायक',
  voiceHint: 'माइक दाबू और भोजपुरी, हिन्दी या हिंग्लिश में पूछू',
  listen: 'बोल के पूछू',
  listening: 'सुन रहल हूँ... बोलू',
  askPlaceholder: 'जैसे: "हम किसान हउ, 2 लाख आय हउ, कवन योजना मिली?"',
  send: 'पूछू',
  profileTitle: 'आपकी जानकारी (पात्रता जाँच)',
  findSchemes: 'हमारे लायक योजना खोजू',
  chatIntro: 'नमस्कार! मैं सरकारी साथी हूँ। बताऊ कौन हउ और कवन मदद चाही?',
  samplePrompts: [
    'हम किसान हउ, 2 लाख सालाना आय हउ, कवन योजना मिली?',
    '25 साल के लड़की पढ़ेली, छात्रवृत्ति बताऊ',
    'आयुष्मान भारत के कवन कागज़ चाही?',
    'बनारस बाटे, इहाँ के योजना बताऊ',
  ],
};

const urdu: UiStrings = {
  badge: 'AI FOR BHARAT • اُتّر پردیش',
  title: 'سرکاری ساتھی',
  subtitle: 'بولیے، اسکیم ملے گی — اپنی زبان میں سرکاری اسکیموں کا رہنما',
  voiceHint: 'مائیک دبائیں اور اردو، ہندی یا ہنگلش میں پوچھیں',
  listen: 'آواز سے پوچھیں',
  listening: 'سن رہا ہوں... فرمائیں',
  speak: 'جواب سنیں',
  stopSpeaking: 'روکیں',
  askPlaceholder: 'مثلاً: "میں کسان ہوں، دو لاکھ آمدنی ہے، کون سی اسکیم ملے گی؟"',
  send: 'پوچھیں',
  tryAsking: 'یہ آزمائیں',
  profileTitle: 'آپ کی معلومات (اہلیت کا جائزہ)',
  profileSubtitle: 'تفصیلات درج کریں، ہم آپ کے لیے درست اسکیمیں چنیں گے',
  age: 'عمر (سال)',
  gender: 'جنس',
  income: 'سالانہ آمدنی (₹)',
  category: 'زمرہ',
  occupation: 'پیشہ',
  land: 'زمین (ایکڑ)',
  district: 'ضلع',
  aadhaar: 'آدھار کارڈ ہے؟',
  bank: 'بینک اکاؤنٹ ہے؟',
  female: 'عورت',
  male: 'مرد',
  other: 'دیگر',
  general: 'عام',
  obc: 'OBC',
  sc: 'SC',
  st: 'ST',
  ews: 'EWS',
  farmer: 'کسان',
  student: 'طالب علم',
  informal_worker: 'غیر منظم مزدور',
  salaried: 'ملازم',
  business: 'تاجر',
  unemployed: 'بے روزگار',
  artisan: 'دستکار',
  homemaker: 'گھریلو خاتون',
  yes: 'ہاں',
  no: 'نہیں',
  findSchemes: 'میرے لیے اسکیمیں تلاش کریں',
  reset: 'ری سیٹ',
  matched: 'اہل',
  likely: 'غالباً اہل',
  notEligible: 'اس اسکیم کے اہل نہیں',
  unknown: 'جائزے کے لیے معلومات نامکمل',
  benefits: 'فائدہ',
  eligibility: 'اہلیت',
  documents: 'ضروری دستاویزات',
  howToApply: 'درخواست کیسے دیں',
  officialPortal: 'سرکاری پورٹل',
  helpline: 'ہیلپ لائن',
  verifyNote: 'فائدے اور اہلیت کی حتمی تصدیق ہمیشہ سرکاری پورٹل پر کریں۔',
  districtExplorer: '75 اضلاع • ایک ساتھ',
  districtSubtitle: 'اپنا ضلع منتخب کریں — علاقہ، بولی اور مقامی دستکاری جانیں',
  searchDistrict: 'ضلع تلاش کریں (مثلاً لکھنؤ، بنارس، نویڈا)',
  allRegions: 'تمام علاقے',
  signatureCraft: 'اہم دستکاری / ODOP',
  dialect: 'مقامی بولی',
  region: 'علاقہ',
  chatTitle: 'معاون سے بات کریں',
  chatSubtitle: 'آواز یا تحریر — دونوں دستیاب ہیں',
  chatIntro: 'السلام علیکم! میں سرکاری ساتھی ہوں। بتائیے آپ کون ہیں اور کس مدد کے خواہاں ہیں؟',
  groundedNote: 'یہ معاون صرف محفوظ سرکاری اسکیموں کے ڈیٹا سے جواب دیتا ہے — کوئی من گھڑت معلومات نہیں۔',
  footerNote: 'ہیک اتر پردیش 2026 • AI for Bharat & Vernacular Tech • Riwa Creatives',
  offlineReady: 'آف لائن تیار',
  profileSaved: 'آپ کی معلومات اس آلہ پر محفوظ رہتی ہیں',
  voiceUnsupported: 'اس براؤزر میں آواز دستیاب نہیں — تحریر میں پوچھیں۔',
  samplePrompts: [
    'میں کسان ہوں، دو لاکھ آمدنی ہے، کون سی اسکیم ملے گی؟',
    '25 سالہ خاتون طالب علم ہوں، اسکالرشپ بتائیں',
    'آیوشمان بھارت کے لیے کون سی دستاویزات درکار ہیں؟',
    'لکھنؤ میں کون سی اسکیم ہے؟',
  ],
};

const en: UiStrings = {
  badge: 'AI FOR BHARAT • UTTAR PRADESH',
  title: 'Sarkari Saathi',
  subtitle: 'Speak, find your scheme — a voice-first welfare navigator in your language',
  voiceHint: 'Tap the mic and speak in Hindi, Awadhi, Bhojpuri, Urdu or Hinglish',
  listen: 'Speak your query',
  listening: 'Listening... go ahead',
  speak: 'Read aloud',
  stopSpeaking: 'Stop',
  askPlaceholder: 'e.g. "I am a farmer with ₹2 lakh income, which schemes apply?"',
  send: 'Ask',
  tryAsking: 'Try asking',
  profileTitle: 'Your profile (eligibility check)',
  profileSubtitle: 'Fill in details and we will rank the right schemes for you',
  age: 'Age (years)',
  gender: 'Gender',
  income: 'Annual income (₹)',
  category: 'Category',
  occupation: 'Occupation',
  land: 'Land (acres)',
  district: 'District',
  aadhaar: 'Have Aadhaar?',
  bank: 'Have bank account?',
  female: 'Female',
  male: 'Male',
  other: 'Other',
  general: 'General',
  obc: 'OBC',
  sc: 'SC',
  st: 'ST',
  ews: 'EWS',
  farmer: 'Farmer',
  student: 'Student',
  informal_worker: 'Informal worker',
  salaried: 'Salaried',
  business: 'Business owner',
  unemployed: 'Unemployed',
  artisan: 'Artisan',
  homemaker: 'Homemaker',
  yes: 'Yes',
  no: 'No',
  findSchemes: 'Find schemes for me',
  reset: 'Reset',
  matched: 'Eligible',
  likely: 'Likely eligible',
  notEligible: 'Not eligible',
  unknown: 'More details needed',
  benefits: 'Benefit',
  eligibility: 'Eligibility',
  documents: 'Documents needed',
  howToApply: 'How to apply',
  officialPortal: 'Official portal',
  helpline: 'Helpline',
  verifyNote: 'Always confirm final eligibility and benefits on the official portal.',
  districtExplorer: '75 districts • one confluence',
  districtSubtitle: 'Pick your district to explore its region, dialect and signature craft',
  searchDistrict: 'Search a district (e.g. Lucknow, Banaras, Noida)',
  allRegions: 'All regions',
  signatureCraft: 'Signature craft / ODOP',
  dialect: 'Dialect',
  region: 'Region',
  chatTitle: 'Talk to the assistant',
  chatSubtitle: 'Voice or text — both work',
  chatIntro: 'Hello! I am Sarkari Saathi. Tell me who you are and what you need — I only answer from verified government scheme data.',
  groundedNote: 'Grounded strictly in a curated official scheme dataset — zero fabricated answers.',
  footerNote: 'Hack Uttar Pradesh 2026 • AI for Bharat & Vernacular Tech • Riwa Creatives',
  offlineReady: 'Offline ready',
  profileSaved: 'Your profile stays on this device',
  voiceUnsupported: 'Voice is unavailable in this browser — type your question instead.',
  samplePrompts: [
    'I am a farmer with ₹2 lakh annual income, which schemes apply?',
    'I am a 25-year-old female student, show scholarships',
    'What documents are needed for Ayushman Bharat?',
    'Tell me about schemes in Lucknow',
  ],
};

export const UI: Record<Language, UiStrings> = { hi, awadhi, bhojpuri, urdu, en };

export function getSpeechLocale(lang: Language): string {
  return LANGUAGES.find((l) => l.code === lang)?.speechLocale ?? 'hi-IN';
}
