import React, { useEffect, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { NarratorStatus } from '../types/exam';
import { narrator } from '../utils/speech';

interface NarratorBarProps {
  id: string;
  label: string;
  text: string;
  rate: number;
  onRateChange: (rate: number) => void;
  compact?: boolean;
}

const SPEED_OPTIONS = [0.8, 0.9, 1, 1.15, 1.3];

export const NarratorBar: React.FC<NarratorBarProps> = ({
  id,
  label,
  text,
  rate,
  onRateChange,
  compact = false,
}) => {
  const [activeId, setActiveId] = useState<string | null>(() => narrator.getState().activeId);
  const [status, setStatus] = useState<NarratorStatus>(() => narrator.getState().status);
  const supported = narrator.isSupported();

  useEffect(() => {
    return narrator.subscribe((nextId, nextStatus) => {
      setActiveId(nextId);
      setStatus(nextStatus);
    });
  }, []);

  if (!supported) {
    return null;
  }

  const isThisActive = activeId === id;
  const isPlaying = isThisActive && status === 'playing';
  const isPaused = isThisActive && status === 'paused';

  const handlePlay = () => {
    narrator.play(id, text, rate);
  };

  const handlePause = () => {
    narrator.pause();
  };

  const handleResume = () => {
    narrator.resume();
  };

  const handleStop = () => {
    narrator.stop();
  };

  const handleRate = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = Number(e.target.value);
    onRateChange(val);
    narrator.setRate(val);
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-2 rounded-xl border transition-colors ${
        isThisActive
          ? 'border-[#2563EB]/40 bg-[#EFF6FF]'
          : 'border-[#DCE5F2] bg-[#F8FAFC]'
      } ${compact ? 'px-2.5 py-1.5' : 'px-3 py-2'}`}
      role="group"
      aria-label={`Kontrol narator ${label}`}
    >
      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] mr-1">
        <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? 'text-[#2563EB]' : 'text-[#64748B]'}`} aria-hidden="true" />
        <span className="whitespace-nowrap">{label}</span>
      </div>

      {!isThisActive && (
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1528] hover:bg-[#1E3A8A] text-white px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[30px]"
          aria-label={`Putar narator ${label}`}
        >
          <Play className="w-3 h-3 fill-current" aria-hidden="true" />
          Putar
        </button>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={handlePause}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[30px]"
          aria-label={`Jeda narator ${label}`}
        >
          <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
          Pause
        </button>
      )}

      {isPaused && (
        <button
          type="button"
          onClick={handleResume}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[30px]"
          aria-label={`Lanjutkan narator ${label}`}
        >
          <Play className="w-3 h-3 fill-current" aria-hidden="true" />
          Lanjutkan
        </button>
      )}

      {isThisActive && (
        <button
          type="button"
          onClick={handleStop}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] text-[#0F172A] px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[30px]"
          aria-label={`Hentikan narator ${label}`}
        >
          <Square className="w-3 h-3 fill-current" aria-hidden="true" />
          Stop
        </button>
      )}

      <label className="inline-flex items-center gap-1 text-[11px] font-medium text-[#475569] ml-auto">
        <span className="sr-only">Kecepatan suara</span>
        <select
          value={rate}
          onChange={handleRate}
          className="rounded-md border border-[#CBD5E1] bg-white px-1.5 py-1 text-[11px] font-mono tabular-nums text-[#0F172A] focus:border-[#2563EB]"
          aria-label={`Kecepatan suara ${label}`}
        >
          {SPEED_OPTIONS.map((spd) => (
            <option key={spd} value={spd}>
              {spd}×
            </option>
          ))}
        </select>
      </label>
    </div>
  );
};
