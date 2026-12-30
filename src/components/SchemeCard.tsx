import { useState } from 'react';
import { CATEGORY_LABELS } from '../data/schemes';
import { localized } from '../engine/eligibility';
import type { UiStrings } from '../data/i18n';
import type { Language, SchemeMatch } from '../types';

interface Props {
  match: SchemeMatch;
  lang: Language;
  ui: UiStrings;
  highlighted?: boolean;
  onReadAloud: (text: string) => void;
}

const STATUS_CLASS: Record<SchemeMatch['status'], string> = {
  eligible: 'status-eligible',
  likely: 'status-likely',
  not_eligible: 'status-no',
  unknown: 'status-unknown',
};

export function SchemeCard({ match, lang, ui, highlighted, onReadAloud }: Props) {
  const [open, setOpen] = useState(false);
  const { scheme, status, matched, unmet, missingInfo } = match;
  const label = lang === 'en' ? scheme.name.en : scheme.name.hi;
  const secondary = lang === 'en' ? scheme.name.hi : scheme.name.en;
  const statusText = {
    eligible: ui.matched,
    likely: ui.likely,
    not_eligible: ui.notEligible,
    unknown: ui.unknown,
  }[status];
  const category = CATEGORY_LABELS[scheme.category][lang === 'en' ? 'en' : 'hi'];

  const speakText = [
    label,
    `${ui.benefits}: ${localized(scheme.benefit, lang === 'en' ? 'en' : 'hi')}`,
    `${ui.documents}: ${scheme.documents[lang === 'en' ? 'en' : 'hi'].join(', ')}`,
    `${ui.officialPortal}: ${scheme.officialUrl}`,
  ].join('. ');

  return (
    <article className={`scheme-card ${STATUS_CLASS[status]}${highlighted ? ' highlighted' : ''}`}>
      <div className="scheme-top">
        <div className="scheme-meta">
          <span className={`status-pill ${STATUS_CLASS[status]}`}>{statusText}</span>
          <span className="category-pill">{category}</span>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={() => onReadAloud(speakText)}
          aria-label={`${ui.speak}: ${label}`}
          title={ui.speak}
        >
          🔊
        </button>
      </div>

      <h3>{label}</h3>
      <p className="scheme-secondary">{secondary}</p>
      <p className="scheme-summary">{localized(scheme.summary, lang === 'en' ? 'en' : 'hi')}</p>
      <div className="benefit-line">
        <strong>{ui.benefits}:</strong> {localized(scheme.benefit, lang === 'en' ? 'en' : 'hi')}
      </div>

      {(matched.length > 0 || unmet.length > 0 || missingInfo.length > 0) && (
        <div className="reason-list">
          {matched.slice(0, 2).map((r, i) => (
            <div key={`m${i}`} className="reason good">✓ {localized(r, lang === 'en' ? 'en' : 'hi')}</div>
          ))}
          {unmet.slice(0, 2).map((r, i) => (
            <div key={`u${i}`} className="reason bad">✕ {localized(r, lang === 'en' ? 'en' : 'hi')}</div>
          ))}
          {missingInfo.slice(0, 2).map((r, i) => (
            <div key={`q${i}`} className="reason neutral">? {localized(r, lang === 'en' ? 'en' : 'hi')}</div>
          ))}
        </div>
      )}

      <div className="scheme-actions">
        <button type="button" className="secondary-button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? '−' : '+'} {open ? (lang === 'en' ? 'Hide details' : 'विवरण छिपाएँ') : (lang === 'en' ? 'Documents & steps' : 'दस्तावेज़ व आवेदन')}
        </button>
        <a className="portal-link" href={scheme.officialUrl} target="_blank" rel="noreferrer">
          {ui.officialPortal} ↗
        </a>
      </div>

      {open && (
        <div className="scheme-details">
          <div className="detail-block">
            <h4>{ui.eligibility}</h4>
            <p>{localized(scheme.criteria.description, lang === 'en' ? 'en' : 'hi')}</p>
          </div>
          <div className="detail-block">
            <h4>{ui.documents}</h4>
            <ul>
              {scheme.documents[lang === 'en' ? 'en' : 'hi'].map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </div>
          <div className="detail-block">
            <h4>{ui.howToApply}</h4>
            <ol>
              {scheme.steps[lang === 'en' ? 'en' : 'hi'].map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="detail-footer">
            <span>{ui.helpline}: <strong>{scheme.helpline}</strong></span>
            <span className="source">{scheme.source}</span>
          </div>
          <p className="verify-note">⚠ {ui.verifyNote}</p>
        </div>
      )}
    </article>
  );
}
