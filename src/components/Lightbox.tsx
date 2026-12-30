import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryPhoto } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function Lightbox({ photos, currentIndex, onClose, onSelect }: LightboxProps) {
  useEffect(() => {
    if (currentIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelect((currentIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelect((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [currentIndex, photos.length, onClose, onSelect]);

  if (currentIndex === null || !photos[currentIndex]) return null;
  const photo = photos[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery preview"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((currentIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((currentIndex + 1) % photos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl flex flex-col gap-4"
      >
        <ResilientImage
          src={photo.src}
          alt={photo.title}
          objectPosition={photo.objectPosition}
          loading="eager"
          className="w-full max-h-[70vh] aspect-[16/10] rounded-lg"
        />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
          <div>
            <p className="text-xs text-[#E2C67F] mb-1">
              {photo.category} · {currentIndex + 1} of {photos.length}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-medium">{photo.title}</h3>
            <p className="text-sm text-white/80 mt-1 max-w-2xl">{photo.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
