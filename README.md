# सरकारी साथी | Sarkari Saathi

> **Voice-first vernacular citizen scheme navigator for Uttar Pradesh**
> Built for **Hack Uttar Pradesh 2026** — Arena 01: *AI for Bharat & Vernacular Tech* (Riwa Creatives)

[![CI & Deploy (GitHub Pages)](https://github.com/yashuraghuvanshi4-pixel/sarkari-saathi/actions/workflows/ci-pages.yml/badge.svg)](https://github.com/yashuraghuvanshi4-pixel/sarkari-saathi/actions/workflows/ci-pages.yml)

**बोलिये, योजना मिलेगी** — हिन्दी, अवधी, भोजपुरी, उर्दू या हिंग्लिश में बोलें और जानें कि आपके लिए कौन-कौन सी सरकारी योजनाएँ मिल सकती हैं, क्यों मिलती हैं, कौन-कौन से दस्तावेज़ चाहिए और आवेदन कैसे करना है।

---

## 🔗 Live demo & repository

| चीज़ | लिंक |
| --- | --- |
| **Live deployed demo** (GitHub Pages, `/docs`) | https://yashuraghuvanshi4-pixel.github.io/sarkari-saathi/ |
| **GitHub repository** | https://github.com/yashuraghuvanshi4-pixel/sarkari-saathi |

> Static SPA (~78 KB gzipped JS), **कोई API key नहीं**, **कोई per-query network call नहीं**, offline-first service worker — गाँव के कमज़ोर नेटवर्क और सस्ते फ़ोन पर भी चलता है।

---

## 🎯 समस्या और प्रभाव (Problem & Impact)

उत्तर प्रदेश में **75 ज़िले**, 5+ प्रमुख बोलियाँ और दर्जनों केंद्र/राज्य कल्याण योजनाएँ हैं। आम नागरिक — खासकर किसान, महिलाएँ, कारीगर, छात्र और बुज़ुर्ग — तीन समस्याओं में फँसते हैं:

1. **भाषा की दीवार:** पोर्टल अंग्रेज़ी/हिन्दी में हैं; अवधी, भोजपुरी या उर्दू में मदद नहीं मिलती।
2. **पात्रता की उलझन:** नियम PDF और अलग-अलग पोर्टलों में बिखरे हैं, जिससे आवेदन रिजेक्ट होता है।
3. **गलत जानकारी का जोखिम:** बिचौलिए या hallucinate करने वाले चैटबॉट गलत लाभ/पात्रता बता देते हैं।

**Sarkari Saathi** इसे एक *voice-first*, *grounded* (सिर्फ़ सत्यापित डेटा से उत्तर), *explainable* (करण सहित) सहायक से हल करता है।

---

## ⚙️ Project कैसे काम करता है — पूरा फ़्लो (How it works)

```mermaid
flowchart TD
    A["👤 नागरिक बोलता या टाइप करता है<br/>'मैं किसान हूँ, 2 लाख आय है, कौन सी योजना मिलेगी?'"] --> B{"इनपुट मोड"}
    B -->|"🎤 माइक / वॉइस"| C["Web Speech API<br/>SpeechRecognition<br/>hi-IN · ur-IN · en-IN"]
    B -->|"⌨️ टेक्स्ट / Sample chip"| D["Text input"]
    C --> E["parseQuery()<br/>src/engine/intent.ts"]
    D --> E
    E --> F["normalizeText()<br/>देवनागरी/उर्दू अंक, मात्राएँ, विराम चिह्न साफ़"]
    F --> G["Entity extraction<br/>आयु · वार्षिक आय · लिंग · वर्ग · व्यवसाय · ज़िला · योजना"]
    G --> H["Intent classification<br/>find_schemes · documents · apply · helpline · greeting · district"]
    H --> I["Profile merge + localStorage<br/>CitizenProfile अपडेट"]
    I --> J["rankSchemes()<br/>src/engine/eligibility.ts<br/>16 योजनाओं पर नियम-आधारित जाँच"]
    K[("Knowledge Base<br/>schemes.ts 16 · districts.ts 75 · i18n.ts 5")] -.->|"उत्तर सिर्फ़ इसी से"| J
    J --> L["generateReply()<br/>src/engine/respond.ts<br/>भाषा के अनुसार उत्तर + schemeIds"]
    L --> M["UI अपडेट<br/>Chat bubble + highlighted Scheme cards + Profile form"]
    M --> N["🔊 SpeechSynthesis (वैकल्पिक)<br/>जवाब पढ़कर सुनाया"]
```

### चरण-दर-चरण (Hinglish me)

| Step | क्या होता है | कोड |
| --- | --- | --- |
| **1. इनपुट** | माइक दबाने पर ब्राउज़र की Web Speech API बोली को टेक्स्ट में बदलती है; माइक न हो या अनुमति न मिले तो टाइप कर सकते हैं। चुनी भाषा के अनुसार `hi-IN` / `ur-IN` / `en-IN` लocale लगता है। | `src/hooks/useSpeech.ts`, `src/components/VoiceBar.tsx` |
| **2. सफ़ाई (Normalize)** | `०१२३` → `0123`, उर्दू अंक → अंग्रेज़ी अंक, नुक्ते/मात्राएँ सामान्यीकृत, punctuation साफ़ — ताकि "बोली हुई" और "लिखी हुई" भाषा एक जैसी मिलें। | `src/engine/normalize.ts` |
| **3. समझ (Intent + Entities)** | बोली से *आय* (`2 लाख`, `दो लाख`, `₹2,00,000`), *आयु* (`25 साल`), *लिंग*, *जाति/वर्ग*, *व्यवसाय* (किसान/छात्र/कारीगर…), *ज़िला* (75 नाम + बनारस/काशी/नोएडा जैसे उपनाम) और *योजना का नाम* निकाला जाता है। साथ ही इरादा तय होता है: योजना खोजना, दस्तावेज़, आवेदन प्रक्रिया, हेल्पलाइन, ज़िला जानकारी या अभिवादन। | `src/engine/intent.ts`, `src/data/districts.ts` |
| **4. प्रोफ़ाइल** | मिली जानकारी नागरिक की प्रोफ़ाइल में जुड़ती है और `localStorage` में सुरक्षित रहती है (अगली बार फिर नहीं बताना पड़ता)। फ़ॉर्म से भी सीधे आयु/आय/वर्ग/ज़िला भरा जा सकता है। | `src/hooks/useLocalStorage.ts`, `src/components/ProfileForm.tsx` |
| **5. पात्रता जाँच** | हर योजना के Structured नियम (आयु, आय सीमा, लिंग, वर्ग, व्यवसाय, भूमि, OR-लॉजिक, आधार/बैंक) की जाँच होती है। जो मिला `✓ matched`, जो नहीं `✕ unmet`, जो पता नहीं `? missingInfo`। | `src/engine/eligibility.ts`, `src/data/schemes.ts` |
| **6. उत्तर निर्माण** | उत्तर **केवल** curated scheme database से बनता है — न कोई मनगढ़ंत आँकड़ा, न external LLM। भाषा के अनुसार हिन्दी/उर्दू/अंग्रेज़ी में जवाब + संबंधित योजना IDs लौटते हैं। | `src/engine/respond.ts`, `src/data/i18n.ts` |
| **7. दिखाना व सुनाना** | चैट में उत्तर, नीचे हाइलाइटेड योजना कार्ड (लाभ, कारण, दस्तावेज़, आवेदन Steps, हेल्पलाइन, आधिकारिक पोर्टल) और 🔊 बटन से उत्तर सुनने की सुविधा। | `src/components/ChatPanel.tsx`, `src/components/SchemeCard.tsx` |

---

## 🏗️ आर्किटेक्चर डायग्राम (System Architecture)

```mermaid
flowchart LR
    subgraph Device["Browser / Device (offline-capable)"]
        UI["React UI<br/>Header · VoiceBar · ChatPanel<br/>ProfileForm · SchemeCard · DistrictExplorer"]
        Hooks["Hooks<br/>useSpeech · useLocalStorage"]
        Engine["Deterministic Engine<br/>normalize → intent → eligibility → respond"]
        Data["Curated Knowledge Base<br/>16 schemes · 75 districts · 5 languages"]
        SW["Service Worker<br/>sw.js offline cache"]
        WebAPI["Web Speech API<br/>Recognition + Synthesis"]
    end

    UI -->|"query / profile"| Hooks
    UI -->|"parseQuery · rankSchemes · generateReply"| Engine
    Engine -->|"grounded lookup"| Data
    Hooks -->|"mic + TTS"| WebAPI
    SW -.->|"cache-first fallback"| UI
    UI -.->|"persist profile"| Hooks
```

### फ़ाइल संरचना

```text
src/
├── data/
│   ├── schemes.ts       # 16 source-linked योजनाएँ (द्विभाषा, criteria, docs, steps, portal, helpline)
│   ├── districts.ts     # UP के सभी 75 ज़िले + aliases, region, dialect, ODOP craft
│   └── i18n.ts          # हिन्दी / अवधी / भोजपुरी / اردو / English UI strings + speech locale
├── engine/
│   ├── normalize.ts     # Devanagari/Urdu digits, number words, आय/आयु/लिंग/वर्ग/व्यवसाय पार्सर
│   ├── intent.ts        # Intent classification + entity extraction
│   ├── eligibility.ts   # 7-Criteria explainable scoring, OR-logic, query-affinity ranking
│   └── respond.ts       # Grounded response generation (hi / ur / en)
├── hooks/
│   ├── useSpeech.ts     # SpeechRecognition + SpeechSynthesis lifecycle
│   └── useLocalStorage.ts
├── components/          # Header, VoiceBar, ChatPanel, ProfileForm, SchemeCard, DistrictExplorer
├── App.tsx              # State orchestration
└── styles.css           # Mobile-first, high-contrast, A+ large-text mode
public/
├── manifest.webmanifest # PWA installability
├── icon.svg
└── .nojekyll            # GitHub Pages को static serve करने के लिए
docs/                    # Production build (GitHub Pages source)
```

---

## 🧮 पात्रता इंजन कैसे फैसला करता है (Eligibility Decision Flow)

```mermaid
flowchart TD
    S["Scheme + CitizenProfile"] --> C1{"anyOf / category / gender<br/>जानकारी मौजूद है?"}
    C1 -->|"नहीं"| M1["+missingInfo<br/>confidence घटे"]
    C1 -->|"हाँ · पूरा"| P1["+matched ✓"]
    C1 -->|"हाँ · मेल नहीं"| U1["+unmet ✕"]
    M1 --> C2["आयु · आय · व्यवसाय · भूमि<br/>· आधार/बैंक की जाँच"]
    P1 --> C2
    U1 --> C2
    C2 --> D{"कोई unmet है?"}
    D -->|"हाँ"| NE["not_eligible<br/>कारण स्पष्ट बताया"]
    D -->|"नहीं"| E{"matched > 0 और<br/>missingInfo = 0?"}
    E -->|"हाँ"| EL["eligible"]
    E -->|"नहीं"| LK["likely<br/>कुछ जानकारी की कमी"]
    NE --> R["score = 55 + matched×12 − unmet×45 − missing×5<br/>+ query affinity, फिर sort"]
    EL --> R
    LK --> R
    R --> OUT["Reason tags + दस्तावेज़ + Steps<br/>+ हेल्पलाइन + आधिकारिक पोर्टल"]
```

**महत्वपूर्ण:** जब कोई फ़ील्ड पता न हो, तो इंजन उसे *eligible* मानकर झूठा दावा नहीं करता — `likely` दिखाकर पूछता है ("आय की जानकारी आवश्यक")। इससे गलत आवेदन की संभावना कम होती है।

---

## 🧪 लाइव उदाहरण (Sequence Walkthrough)

```mermaid
sequenceDiagram
    actor U as नागरिक
    participant V as VoiceBar / useSpeech
    participant I as intent.ts + normalize.ts
    participant P as CitizenProfile
    participant E as eligibility.ts
    participant R as respond.ts
    participant UI as Chat + SchemeCards

    U->>V: "मैं किसान हूँ, 2 लाख सालाना आय है, कौन सी योजना मिलेगी?"
    V->>I: parseQuery(text)
    I-->>I: normalizeText → "मैं किसान हूँ, 2 लाख सालाना आय है..."<br/>parseAmount → 200000 · parseOccupation → farmer<br/>intent → find_schemes
    I->>P: mergeProfile({ annualIncome: 200000, occupation: "farmer" })
    P->>E: rankSchemes(profile, SCHEMES, query)
    E-->>E: PM-KISAN → eligible (किसान मानदंड ✓)<br/>PM-Fasal Bima → likely<br/>अन्य → not_eligible / likely
    E->>R: matches + profile + lang
    R-->>UI: हिन्दी उत्तर + schemeIds [pm-kisan, pmfby, ...]
    UI-->>U: चैट उत्तर + हाइलाइटेड कार्ड + 🔊 सुनने का विकल्प
```

**दूसरे उदाहरण:**

| नागरिक की बोली | निकले entities | उत्तर |
| --- | --- | --- |
| `"25 साल की महिला छात्रा हूँ, छात्रवृत्ति बताओ"` | `age=25, gender=female, occupation=student, scheme=up-scholarship` | UP Scholarship को सबसे ऊपर + Stand-Up India, PM Ujjwala आदि |
| `"62 साल की विधवा हूँ, 1 लाख आय, पेंशन?"` | `age=62, gender=female, income=100000` | NSAP (वृद्धावस्था/विधवा पेंशन) सबसे ऊपर |
| `"आयुष्मान भारत के दस्तावेज़ बताइए"` | `scheme=ayushman-bharat, intent=documents` | आधार, राशनकार्ड/SECC, आयुष्मान कार्ड + आधिकारिक पोर्टल |
| `"बनारस में कौन सी योजना है?"` | `district=Varanasi, intent=find_schemes` | ज़िला जानकारी (क्षेत्र, अवधी/भोजपुरी बोली, ODOP) + पात्र योजनाएँ |

---

## ✨ मुख्य विशेषताएँ (Features)

- **5-भाषा इंटरफ़ेस**: हिन्दी, अवधी, भोजपुरी, اردو, English — क्षेत्रीय अभिवादन व उदाहरण प्रॉम्प्ट सहित।
- **वॉइस इनपुट और आउटपुट**: Web Speech API (`hi-IN`, `ur-IN`, `en-IN`), टेक्स्ट fallback के साथ।
- **Vernacular NLU**: देवनागरी/उर्दू अंक व शब्द-संख्याएँ (`दो लाख`, `₹2,00,000`), आयु, वर्ग, व्यवसाय और 75 ज़िलों के उपनाम समझता है।
- **Explainable eligibility**: 7 प्रकार के नियम + priority-group OR-लॉजिक; `eligible`, `likely`, `not_eligible`, `unknown` + कारण टैग।
- **Zero-hallucination**: हर उत्तर सिर्फ़ `src/data/schemes.ts` से; आधिकारिक पोर्टल और हेल्पलाइन सहित।
- **16 क्यूरेटेड योजनाएँ**: कृषि, स्वास्थ्य, आवास, शिक्षा, आजीविका, सामाजिक सुरक्षा, वित्त, महिला व बाल विकास।
- **75-ज़िला एक्सप्लोरर**: क्षेत्र, बोली, हस्तकला / ODOP के साथ खोज।
- **ग्रामीण-अनुकूल UX**: `A+` बड़ा टेक्स्ट, हाई-कंट्रास्ट स्टेटस, बड़े टच टारगेट, localStorage प्रोफ़ाइल, PWA + ऑफ़लाइन कैश।

---

## 🏆 Hack UP 2026 मूल्यांकन मापदंड

| मापदंड | Weight | कैसे कवर किया |
| --- | --- | --- |
| Innovation & Originality | 25% | बिना पेड LLM API के deterministic, zero-hallucination vernacular NLU; बोली हुई राशि/आयु पार्सिंग + ज़िला बोली जानकारी, पूर्ण ऑफ़लाइन |
| Technical Complexity & Architecture | 30% | Typed मॉड्यूलर rule engine, 7-क्राइटेरिया explainable scoring + OR-logic, speech lifecycle hooks, PWA offline caching, static SPA build |
| Real-World Impact & Feasibility | 25% | 16 सत्यापित योजनाएँ + सभी 75 ज़िले, आधिकारिक पोर्टल व हेल्पलाइन, कम-बैंडविड्थ मोबाइल-फ़र्स्ट डिज़ाइन, बुज़ुर्गों के लिए `A+` मोड |
| Design & User Experience | 20% | Voice-first हीरो, 5-भाषा स्विचर, चैट + विस्तार योग्य कार्ड, स्टेटस पिल्स, सैंपल प्रॉम्प्ट, लाइव ज़िला खोज |

---

## 💻 Locally चलाएँ

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc -b + vite build → docs/ (GitHub Pages के लिए)
npm run preview   # docs/ का local preview
```

---

## 📚 डेटा स्रोत व उद्धरण

योजना विवरण, पात्रता, दस्तावेज़ और आधिकारिक पोर्टल संबंधित Government of India / Government of Uttar Pradesh पोर्टलों से संकलित किए गए हैं:

- PM-KISAN — https://pmkisan.gov.in/
- Ayushman Bharat PM-JAY — https://beneficiary.nha.gov.in/ , https://www.nha.gov.in/
- PM Awas Yojana (Gramin) — https://pmayg.nic.in/
- MGNREGA — https://nrega.nic.in/
- Sukanya Samriddhi Yojana — https://www.indiapost.gov.in/
- UP Scholarship / NSP — https://scholarship.up.gov.in/ , https://scholarships.gov.in/
- PM Ujjwala Yojana — https://pmuy.gov.in/
- PM MUDRA Yojana — https://www.mudra.org.in/
- Atal Pension Yojana — https://en.psa.gov.in/atal-pension-yojana
- PM Fasal Bima Yojana — https://pmfby.gov.in/
- PM Jan Dhan Yojana — https://www.pmjdy.gov.in/
- Stand-Up India — https://www.standupindia.in/
- PM Vishwakarma — https://pmvishwakarma.gov.in/
- PM-FME — https://pmfme.mofpi.gov.in/
- NSAP — https://nsap.nic.in/
- e-Shram — https://eshram.gov.in/
- ज़िला सूची, क्षेत्र व बोलियाँ — https://en.wikipedia.org/wiki/List_of_districts_of_Uttar_Pradesh

Open-source: React 18, TypeScript, Vite (MIT). पूरा/application कोड इसी हैकाथॉन के लिए लिखा गया है; कोई तैयार टेम्पलेट या कॉपी सबमिशन नहीं।

> **अस्वीकरण:** योजनाओं के लाभ, पात्रता और दस्तावेज़ बदल सकते हैं। आवेदन से पहले आधिकारिक पोर्टल पर अवश्य पुष्टि करें। यह एक स्वतंत्र हैकाथॉन प्रोटोटाइप है, सरकारी सेवा नहीं।

## License

MIT — [LICENSE](./LICENSE) देखें।
