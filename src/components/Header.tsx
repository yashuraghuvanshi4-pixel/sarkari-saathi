import { LANGUAGES } from '../data/i18n';
import type { UiStrings } from '../data/i18n';
import type { Language } from '../types';

interface Props {
  ui: UiStrings;
  lang: Language;
  onLangChange: (lang: Language) => void;
  largeText: boolean;
  onToggleLargeText: () => void;
}

export function Header({ ui, lang, onLangChange, largeText, onToggleLargeText }: Props) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 128 128" width="44" height="44">
              <rect width="128" height="128" rx="28" fill="#1f3557" />
              <path d="M64 22 L100 38 V64 C100 86 84 101 64 108 C44 101 28 86 28 64 V38 Z" fill="#f2a43b" opacity="0.18" stroke="#f2a43b" stroke-width="4" />
              <path d="M45 55 Q64 39 83 55" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" />
              <circle cx="45" cy="68" r="7" fill="#f2a43b" />
              <circle cx="83" cy="68" r="7" fill="#f2a43b" />
              <path d="M46 85 Q64 97 82 85" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" />
            </svg>
          </div>
          <div>
            <div className="badge">{ui.badge}</div>
            <h1>{ui.title}</h1>
          </div>
        </div>
        <div className="header-controls">
          <span className="offline-pill" title={ui.profileSaved}>
            <span className="dot" /> {ui.offlineReady}
          </span>
          <button
            type="button"
            className={`a11y-toggle${largeText ? ' active' : ''}`}
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            title="Accessibility: larger text"
          >
            A+
          </button>
          <label className="lang-picker">
            <span className="visually-hidden">Language / भाषा</span>
            <select value={lang} onChange={(e) => onLangChange(e.target.value as Language)}>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </header>
  );
}
