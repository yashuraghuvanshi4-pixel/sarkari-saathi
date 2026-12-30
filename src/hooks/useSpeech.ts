import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseSpeechResult {
  recognitionSupported: boolean;
  synthesisSupported: boolean;
  listening: boolean;
  speaking: boolean;
  error?: string;
  startListening: (locale: string, onFinal: (transcript: string) => void) => void;
  stopListening: () => void;
  speak: (text: string, locale: string) => void;
  stopSpeaking: () => void;
}

function getRecognizer(): SpeechRecognitionConstructor | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.SpeechRecognition ?? window.webkitSpeechRecognition;
}

export function useSpeech(): UseSpeechResult {
  const recognizerRef = useRef<SpeechRecognitionLike | null>(null);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const recognitionSupported = Boolean(getRecognizer());
  const synthesisSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopListening = useCallback(() => {
    recognizerRef.current?.stop();
    recognizerRef.current = null;
    setListening(false);
  }, []);

  const startListening = useCallback(
    (locale: string, onFinal: (transcript: string) => void) => {
      const Ctor = getRecognizer();
      if (!Ctor) {
        setError('speech_unsupported');
        return;
      }
      setError(undefined);
      try {
        recognizerRef.current?.abort();
        const rec = new Ctor();
        rec.lang = locale;
        rec.continuous = false;
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        rec.onstart = () => setListening(true);
        rec.onresult = (event) => {
          const result = event.results[event.results.length - 1];
          const transcript = result?.[0]?.transcript?.trim();
          if (result?.isFinal && transcript) onFinal(transcript);
        };
        rec.onerror = (event) => {
          setListening(false);
          if (event.error !== 'aborted' && event.error !== 'no-speech') {
            setError(event.error);
          }
        };
        rec.onend = () => {
          setListening(false);
          recognizerRef.current = null;
        };
        recognizerRef.current = rec;
        rec.start();
      } catch {
        setError('speech_start_failed');
        setListening(false);
      }
    },
    [],
  );

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speak = useCallback((text: string, locale: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/https?:\/\/\S+/g, '').slice(0, 700));
    utterance.lang = locale;
    utterance.rate = 0.94;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const voice =
      voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase()) ??
      voices.find((v) => v.lang.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()));
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => () => {
    recognizerRef.current?.abort();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return {
    recognitionSupported,
    synthesisSupported,
    listening,
    speaking,
    error,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
  };
}
