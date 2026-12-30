import { useState } from 'react';
import type { UiStrings } from '../data/i18n';

interface Props {
  ui: UiStrings;
  listening: boolean;
  recognitionSupported: boolean;
  onSpeakQuery: () => void;
  onSubmitText: (text: string, viaVoice: boolean) => void;
  onSamplePrompt: (text: string) => void;
}

export function VoiceBar({
  ui,
  listening,
  recognitionSupported,
  onSpeakQuery,
  onSubmitText,
  onSamplePrompt,
}: Props) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    onSubmitText(value, false);
    setText('');
  };

  return (
    <section className="voice-hero" aria-label="Voice assistant">
      <p className="hero-subtitle">{ui.subtitle}</p>
      <div className="voice-row">
        <button
          type="button"
          className={`mic-button${listening ? ' listening' : ''}`}
          onClick={onSpeakQuery}
          disabled={!recognitionSupported}
          aria-label={listening ? ui.listening : ui.listen}
        >
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" />
          </svg>
          <span>{listening ? ui.listening : ui.listen}</span>
        </button>
        <form className="query-form" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="query-input">{ui.askPlaceholder}</label>
          <input
            id="query-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={ui.askPlaceholder}
            autoComplete="off"
          />
          <button type="submit" className="send-button" disabled={!text.trim()}>
            {ui.send}
          </button>
        </form>
      </div>
      {!recognitionSupported && <p className="hint warn">{ui.voiceUnsupported}</p>}
      <div className="samples">
        <span className="samples-label">{ui.tryAsking}:</span>
        {ui.samplePrompts.map((prompt) => (
          <button key={prompt} type="button" className="chip" onClick={() => onSamplePrompt(prompt)}>
            {prompt}
          </button>
        ))}
      </div>
    </section>
  );
}
