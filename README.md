# सरकारी साथी | Sarkari Saathi

> **Voice-first vernacular citizen scheme navigator for Uttar Pradesh**
> Built for **Hack Uttar Pradesh 2026** — Arena 01: *AI for Bharat & Vernacular Tech* (Riwa Creatives)

**Boliye, Yojana Milegi** — Speak in Hindi, Awadhi, Bhojpuri, Urdu or Hinglish and discover government welfare schemes you may be eligible for, with explainable reasons, document checklists and official application links.

## Live demo

- Deployed via GitHub Pages from `/docs`: `https://yashuraghuvanshi4-pixel.github.io/sarkari-saathi/`
- Works on low-end phones and patchy rural networks: static SPA, ~100 KB gzipped, offline-first service worker, zero API keys, zero per-query network calls.

## Problem & impact

Uttar Pradesh has 75 districts, 5+ major regional dialects, and dozens of central/state welfare schemes. Citizens — especially first-time users, women, farmers, artisans and the elderly — struggle with:

1. **Language barrier:** portals are primarily English/Hindi and rarely support Awadhi, Bhojpuri or Urdu.
2. **Eligibility confusion:** scheme criteria are scattered across PDFs and portals, leading to rejected applications.
3. **Information risk:** informal intermediaries and hallucinating chatbots spread wrong eligibility/benefit claims.

**Sarkari Saathi** solves this with a *grounded*, *voice-first*, *explainable* vernacular assistant that only answers from a curated, source-linked scheme knowledge base.

## Features

- **5-language interface**: हिन्दी, अवधी, भोजपुरी, اردو, English with regional greeting/prompt localization.
- **Speech input & output** via the Web Speech API (`hi-IN`, `ur-IN`, `en-IN`) with graceful text fallback.
- **Vernacular NLU engine** (`src/engine/`): normalizes Devanagari/Urdu digits, parses spoken amounts ("2 लाख", "दो लाख", "₹2,00,000"), ages ("25 साल"), gender, category, occupation and all 75 UP district names/aliases ("बनारस", "नोएडा", "काशी", "ऑलाहाबाद"…).
- **Explainable eligibility engine**: evaluates 7 structured criteria types (age, income, gender, category, occupation, landholding, Aadhaar/bank) plus OR-logic for priority groups; returns `eligible`, `likely`, `not_eligible`, or `unknown`, with reason tags and missing-field prompts.
- **Zero-hallucination grounded responses**: every answer is assembled strictly from `src/data/schemes.ts` with official portal URLs and helplines; no invented figures, no unverified claim.
- **16 curated schemes** covering agriculture, health, housing, education, livelihood, social security, finance, and women & child development.
- **75-district explorer** with region, dialect and signature craft / ODOP.
- **Accessibility & rural-first UX**: large-text mode (`A+`), high-contrast status pills, big touch targets, keyboard-friendly controls, localStorage profile persistence, PWA manifest and offline cache.

## Architecture

```text
src/
├── data/
│   ├── schemes.ts       # 16 source-linked schemes (bilingual content, criteria, docs, steps)
│   ├── districts.ts     # All 75 UP districts + aliases, regions, dialects, ODOP crafts
│   └── i18n.ts          # UI strings & speech locales for 5 languages
├── engine/
│   ├── normalize.ts     # Devanagari/Urdu digit & number-word normalization, entity parsers
│   ├── intent.ts        # Intent classification + entity extraction from speech/text
│   ├── eligibility.ts   # Deterministic explainable rule scoring & ranking
│   └── respond.ts       # Grounded response generation (hi / ur / en)
├── hooks/
│   ├── useSpeech.ts     # Web Speech recognition + synthesis lifecycle
│   └── useLocalStorage.ts
└── components/          # Header, VoiceBar, ChatPanel, ProfileForm, SchemeCard, DistrictExplorer
```

**Data flow:** Voice/Text → `parseQuery` → profile merge → `rankSchemes` → `generateReply` → chat + highlighted scheme cards → optional TTS read-aloud.

## Evaluation criteria mapping (Hack UP 2026)

| Criterion | Weight | How this project addresses it |
| --- | --- | --- |
| Innovation & Originality | 25% | Deterministic, zero-hallucination vernacular intent engine with spoken rupee/age parsing and district dialect awareness; works fully offline without paid LLM APIs |
| Technical Complexity & Architecture | 30% | Typed modular rule engine, 7-criteria explainable scoring with OR-logic, speech lifecycle hooks, PWA offline caching, static SPa build |
| Real-World Impact & Feasibility | 25% | 16 verified schemes + all 75 UP districts, official portal links & helplines, low-bandwidth mobile-first design, accessibility mode for elderly/differently-abled users |
| Design & User Experience | 20% | Voice-first hero, 5-language switcher, conversational replies with rich expandable cards, status pills, sample prompts, live district search |

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks + builds static site to docs/
npm run preview
```

## Data sources & citations

Scheme details, eligibility summaries, document lists and official portals are adapted from the respective Government of India / Government of Uttar Pradesh programme portals:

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
- District list, regions & dialects — https://en.wikipedia.org/wiki/List_of_districts_of_Uttar_Pradesh (cross-checked against UP government district portal)

Open-source frameworks used: React 18, TypeScript, Vite (MIT). No pre-built proprietary application or copied submission was used; all application code was authored for this hackathon.

> **Disclaimer:** Scheme benefits, eligibility and document requirements can change. Always confirm on the official portal before applying. This is an independent hackathon prototype and is not an official government service.

## License

MIT — see [LICENSE](./LICENSE).
