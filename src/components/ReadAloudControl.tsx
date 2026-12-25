import React, { useEffect, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { LocalePack } from '../data/i18n';

interface ReadAloudControlProps {
  text: string;
  locale: LocalePack;
}

export const ReadAloudControl: React.FC<ReadAloudControlProps> = ({ text, locale }) => {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rate, setRate] = useState(0.95);

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text]);

  if (!supported) return null;

  const handlePlay = () => {
    const synth = window.speechSynthesis;
    if (paused) {
      synth.resume();
      setPaused(false);
      setSpeaking(true);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text.slice(0, 6000));
    utterance.lang = locale.code === 'yo' ? 'en-GB' : locale.code;
    utterance.rate = rate;
    utterance.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };
    synth.speak(utterance);
    setSpeaking(true);
    setPaused(false);
  };

  const handlePause = () => {
    window.speechSynthesis.pause();
    setPaused(true);
    setSpeaking(false);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  return (
    <div className="no-print inline-flex flex-wrap items-center gap-2 rounded-lg bg-white/15 px-3 py-1.5 text-xs text-white">
      <Volume2 className="w-3.5 h-3.5 shrink-0" />
      {!speaking ? (
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex items-center gap-1 font-semibold hover:text-amber-200 cursor-pointer"
        >
          <Play className="w-3 h-3" />
          {paused ? 'Resume' : locale.readAloud}
        </button>
      ) : (
        <button
          type="button"
          onClick={handlePause}
          className="inline-flex items-center gap-1 font-semibold hover:text-amber-200 cursor-pointer"
        >
          <Pause className="w-3 h-3" />
          {locale.pause}
        </button>
      )}
      {(speaking || paused) && (
        <button
          type="button"
          onClick={handleStop}
          className="inline-flex items-center gap-1 text-blue-100 hover:text-white cursor-pointer"
        >
          <Square className="w-3 h-3" />
          {locale.stop}
        </button>
      )}
      <select
        aria-label="Reading speed"
        value={rate}
        onChange={(e) => setRate(Number(e.target.value))}
        className="bg-blue-950/60 text-white border border-white/25 rounded px-1.5 py-0.5 text-[11px] cursor-pointer"
      >
        <option value={0.8}>0.8×</option>
        <option value={0.95}>1.0×</option>
        <option value={1.2}>1.2×</option>
      </select>
    </div>
  );
};
