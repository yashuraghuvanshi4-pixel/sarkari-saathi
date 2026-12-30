import { useCallback, useMemo, useState } from 'react';
import { ChatPanel } from './components/ChatPanel';
import { DistrictExplorer } from './components/DistrictExplorer';
import { Header } from './components/Header';
import { ProfileForm } from './components/ProfileForm';
import { SchemeCard } from './components/SchemeCard';
import { VoiceBar } from './components/VoiceBar';
import { UI, getSpeechLocale } from './data/i18n';
import { CATEGORY_LABELS, SCHEMES } from './data/schemes';
import { rankSchemes } from './engine/eligibility';
import { parseQuery } from './engine/intent';
import { emptyProfile, mergeProfile } from './engine/normalize';
import { generateReply } from './engine/respond';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSpeech } from './hooks/useSpeech';
import type { ChatMessage, CitizenProfile, Language, ParsedQuery, SchemeCategory } from './types';

const INITIAL_PROFILE = emptyProfile();

function introMessage(lang: Language): ChatMessage {
  return {
    id: 'intro',
    role: 'assistant',
    text: UI[lang].chatIntro,
    timestamp: Date.now(),
  };
}

export default function App() {
  const [lang, setLang] = useLocalStorage<Language>('ss:lang', 'hi');
  const [largeText, setLargeText] = useLocalStorage<boolean>('ss:largeText', false);
  const [profile, setProfile] = useLocalStorage<CitizenProfile>('ss:profile', INITIAL_PROFILE);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [introMessage(lang)]);
  const [highlightedIds, setHighlightedIds] = useState<string[]>([]);
  const [lastQuery, setLastQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<SchemeCategory | 'all'>('all');
  const [showAll, setShowAll] = useState(false);
  const [toast, setToast] = useState<string | undefined>();

  const speech = useSpeech();
  const ui = UI[lang];
  const locale = getSpeechLocale(lang);

  const ranked = useMemo(() => rankSchemes(profile, SCHEMES, lastQuery), [profile, lastQuery]);

  const visibleSchemes = useMemo(() => {
    const list = ranked.filter((m) => {
      if (categoryFilter !== 'all' && m.scheme.category !== categoryFilter) return false;
      if (showAll || categoryFilter !== 'all') return true;
      return m.status !== 'not_eligible';
    });
    return showAll || categoryFilter !== 'all' ? list : list.slice(0, 8);
  }, [ranked, categoryFilter, showAll]);

  const eligibleCount = ranked.filter((m) => m.status === 'eligible' || m.status === 'likely').length;

  const appendMessages = useCallback((items: ChatMessage[]) => {
    setMessages((prev) => [...prev.slice(-14), ...items]);
  }, []);

  const handleQuery = useCallback(
    (text: string, viaVoice: boolean) => {
      const parsed = parseQuery(text);
      setLastQuery(text);
      const nextProfile = mergeProfile(profile, parsed.profileUpdates);
      setProfile(nextProfile);
      const reply = generateReply(parsed, nextProfile, lang);
      appendMessages([
        { id: `u-${Date.now()}`, role: 'user', text, timestamp: Date.now() },
        { id: `a-${Date.now() + 1}`, role: 'assistant', text: reply.text, schemeIds: reply.schemeIds, timestamp: Date.now() + 1 },
      ]);
      setHighlightedIds(reply.schemeIds);
      if (viaVoice && speech.synthesisSupported) speech.speak(reply.text, locale);
    },
    [profile, setProfile, lang, appendMessages, speech, locale],
  );

  const handleFind = useCallback(() => {
    const synthetic: ParsedQuery = {
      raw: 'find schemes',
      normalized: '',
      intent: 'find_schemes',
      profileUpdates: {},
      keywords: [],
    };
    const reply = generateReply(synthetic, profile, lang);
    appendMessages([{ id: `a-${Date.now()}`, role: 'assistant', text: reply.text, schemeIds: reply.schemeIds, timestamp: Date.now() }]);
    setHighlightedIds(reply.schemeIds);
    if (speech.synthesisSupported) speech.speak(reply.text, locale);
  }, [profile, lang, appendMessages, speech, locale]);

  const handleLangChange = (next: Language) => {
    setLang(next);
    setMessages((prev) =>
      prev.length === 1 ? [introMessage(next)] : [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: UI[next].chatIntro, timestamp: Date.now() }],
    );
  };

  const handleReadAloud = (text: string) => {
    if (speech.speaking) speech.stopSpeaking();
    else speech.speak(text, locale);
  };

  const handleDistrictSelect = (district: string) => {
    setProfile((prev) => ({ ...prev, district }));
    handleQuery(district, false);
    setToast(district);
    window.setTimeout(() => setToast(undefined), 2500);
  };

  return (
    <div className={`app${largeText ? ' large-text' : ''}`}>
      <Header
        ui={ui}
        lang={lang}
        onLangChange={handleLangChange}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((v) => !v)}
      />

      <main className="container">
        <VoiceBar
          ui={ui}
          listening={speech.listening}
          recognitionSupported={speech.recognitionSupported}
          onSpeakQuery={() =>
            speech.startListening(locale, (transcript) => handleQuery(transcript, true))
          }
          onSubmitText={handleQuery}
          onSamplePrompt={(prompt) => handleQuery(prompt, false)}
        />

        {speech.error && speech.error !== 'speech_unsupported' && (
          <p className="hint warn" role="alert">
            {lang === 'en'
              ? 'Voice could not be captured. Please type your question or allow microphone access.'
              : 'आवाज़ रिकॉर्ड नहीं हो सकी। कृपया माइक की अनुमति दें या टेक्स्ट में पूछें।'}
          </p>
        )}

        <div className="main-grid">
          <div className="left-column">
            <ChatPanel
              ui={ui}
              lang={lang}
              messages={messages}
              onReadAloud={handleReadAloud}
              speaking={speech.speaking}
            />
            <ProfileForm
              ui={ui}
              profile={profile}
              onChange={(patch) => {
                setProfile((prev) => mergeProfile(prev, patch));
                setHighlightedIds([]);
              }}
              onFind={handleFind}
              onReset={() => {
                setProfile(INITIAL_PROFILE);
                setHighlightedIds([]);
                setMessages([introMessage(lang)]);
              }}
            />
          </div>

          <div className="right-column">
            <section className="panel results-panel" aria-live="polite">
              <div className="panel-head">
                <div>
                  <h2>
                    {lang === 'en'
                      ? `Recommended schemes (${eligibleCount})`
                      : `आपके लिए योजनाएँ (${eligibleCount})`}
                  </h2>
                  <p className="panel-sub">
                    {lang === 'en'
                      ? 'Ranked by explainable eligibility rules from verified scheme data'
                      : 'सत्यापित योजना डेटा पर आधारित पात्रता रैंकिंग'}
                  </p>
                </div>
                <button type="button" className="link-button" onClick={() => setShowAll((v) => !v)}>
                  {showAll
                    ? lang === 'en' ? 'Show fewer' : 'कम दिखाएँ'
                    : lang === 'en' ? `All ${SCHEMES.length} schemes` : `सभी ${SCHEMES.length} योजनाएँ`}
                </button>
              </div>

              <div className="category-chips">
                <button
                  type="button"
                  className={`chip${categoryFilter === 'all' ? ' active' : ''}`}
                  onClick={() => setCategoryFilter('all')}
                >
                  {lang === 'en' ? 'All arenas' : 'सभी क्षेत्र'}
                </button>
                {(Object.keys(CATEGORY_LABELS) as SchemeCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`chip${categoryFilter === cat ? ' active' : ''}`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {CATEGORY_LABELS[cat][lang === 'en' ? 'en' : 'hi']}
                  </button>
                ))}
              </div>

              <div className="scheme-list">
                {visibleSchemes.map((match) => (
                  <SchemeCard
                    key={match.scheme.id}
                    match={match}
                    lang={lang}
                    ui={ui}
                    highlighted={highlightedIds.includes(match.scheme.id)}
                    onReadAloud={handleReadAloud}
                  />
                ))}
                {visibleSchemes.length === 0 && (
                  <p className="hint">{lang === 'en' ? 'No schemes in this category yet.' : 'इस श्रेणी में अभी कोई योजना नहीं।'}</p>
                )}
              </div>
              <p className="verify-note footer-verify">⚠ {ui.verifyNote}</p>
            </section>

            <DistrictExplorer
              ui={ui}
              selectedDistrict={profile.district}
              onSelect={handleDistrictSelect}
            />
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>{ui.footerNote}</p>
          <p className="footer-links">
            <a href="https://github.com/yashuraghuvanshi4-pixel/sarkari-saathi" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://hackuttarpradesh.riwacreatives.in" target="_blank" rel="noreferrer">
              Hack UP 2026 ↗
            </a>
          </p>
        </div>
      </footer>

      {toast && <div className="toast" role="status">📍 {toast}</div>}
    </div>
  );
}
