import React, {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {PortfolioPhoto} from '../data/speirsData';

interface LightboxProps {
  photos: PortfolioPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;
  const current = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 bg-[#183B59]/96 flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between text-white max-w-[1440px] w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs sm:text-sm tracking-[0.08em] uppercase text-[#29B9C8] font-semibold">
          {current.category} · {activeIndex + 1} / {photos.length}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photograph viewer"
          className="text-white hover:text-[#29B9C8] p-2 bg-transparent border-0 cursor-pointer transition-colors"
        >
          <X className="w-7 h-7" />
        </button>
      </div>

      <div
        className="flex-1 flex items-center justify-center relative max-w-[1440px] w-full mx-auto my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
          aria-label="Previous project photograph"
          className="hidden sm:flex items-center justify-center p-3 text-white hover:text-[#29B9C8] bg-transparent border-0 cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        <figure className="flex flex-col items-center max-h-full max-w-5xl mx-auto px-2">
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[70vh] w-auto max-w-full object-contain"
            referrerPolicy="no-referrer"
          />
          <figcaption className="mt-5 text-center max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white">{current.title}</h3>
            <p className="mt-1.5 text-sm text-[#EAF4F9]/85">{current.caption}</p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
          aria-label="Next project photograph"
          className="hidden sm:flex items-center justify-center p-3 text-white hover:text-[#29B9C8] bg-transparent border-0 cursor-pointer transition-colors"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      <div
        className="flex sm:hidden items-center justify-center gap-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
          aria-label="Previous project photograph"
          className="p-2 bg-transparent border-0 text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
          aria-label="Next project photograph"
          className="p-2 bg-transparent border-0 text-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
