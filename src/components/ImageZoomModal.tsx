import React, { useEffect, useState } from 'react';
import { RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { StimulusImage } from '../types/exam';

interface ImageZoomModalProps {
  image: StimulusImage | null;
  onClose: () => void;
}

export const ImageZoomModal: React.FC<ImageZoomModalProps> = ({ image, onClose }) => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(1);
  }, [image]);

  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') setScale((s) => Math.min(2.6, Number((s + 0.25).toFixed(2))));
      if (e.key === '-') setScale((s) => Math.max(0.75, Number((s - 0.25).toFixed(2))));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#071022]/92 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Perbesar stimulus visual"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-white/15 bg-[#0B1528]/95 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs sm:text-sm font-medium truncate">
          {image.caption || image.alt}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.75, Number((s - 0.25).toFixed(2))))}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            aria-label="Perkecil gambar"
          >
            <ZoomOut className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="font-mono text-xs tabular-nums min-w-[3.25rem] text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2.6, Number((s + 0.25).toFixed(2))))}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            aria-label="Perbesar gambar"
          >
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setScale(1)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            aria-label="Reset ukuran gambar"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-3 h-9 text-xs font-semibold"
            aria-label="Tutup tampilan perbesar"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Tutup</span>
          </button>
        </div>
      </div>

      <div
        className="flex-1 overflow-auto p-4 sm:p-8 flex items-start justify-center"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-xl shadow-2xl p-2 sm:p-4 transition-transform origin-top duration-150"
          style={{ transform: `scale(${scale})` }}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className="max-w-full h-auto block rounded"
          />
        </div>
      </div>
    </div>
  );
};
