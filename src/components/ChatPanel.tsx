import type { UiStrings } from '../data/i18n';
import type { ChatMessage, Language } from '../types';

interface Props {
  ui: UiStrings;
  lang: Language;
  messages: ChatMessage[];
  onReadAloud: (text: string) => void;
  speaking: boolean;
}

export function ChatPanel({ ui, lang, messages, onReadAloud, speaking }: Props) {
  return (
    <section className="panel chat-panel" aria-labelledby="chat-heading" aria-live="polite">
      <div className="panel-head">
        <div>
          <h2 id="chat-heading">{ui.chatTitle}</h2>
          <p className="panel-sub">{ui.chatSubtitle}</p>
        </div>
        <span className="grounded-badge">{lang === 'en' ? 'Grounded AI' : 'सत्यापित डेटा'}</span>
      </div>
      <div className="chat-log">
        {messages.map((m) => (
          <div key={m.id} className={`bubble-row ${m.role}`}>
            <div className="bubble">
              <p>{m.text}</p>
              {m.role === 'assistant' && (
                <button
                  type="button"
                  className="bubble-speak"
                  onClick={() => onReadAloud(m.text)}
                  aria-label={ui.speak}
                >
                  🔊 {speaking ? ui.stopSpeaking : ui.speak}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="hint">{ui.groundedNote}</p>
    </section>
  );
}
