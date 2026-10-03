import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Info } from 'lucide-react';
import { getGalleryItems } from '../utils/media';
import { galleryConfigs } from '../data/galleries';

interface GalleryProps {
  id: string;
  className?: string;
}

export const Gallery: React.FC<GalleryProps> = ({ id, className = '' }) => {
  const items = getGalleryItems(id);
  const config = galleryConfigs[id];
  const total = items?.length || 0;
  const hasMultiple = total > 1;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    // Default to false if user prefers reduced motion
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);

  // Monitor visibility of the document
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Monitor intersection so offscreen galleries do not run background timers
  useEffect(() => {
    const node = containerRef.current;
    if (!node || !hasMultiple) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMultiple]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  }, [total]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  }, [total]);

  // Autoplay timer effect: runs when hasMultiple, isPlaying, and not paused by hover/focus/offscreen
  useEffect(() => {
    if (!hasMultiple || !isPlaying || isHovered || isFocused || !isIntersecting || !isDocumentVisible) {
      return;
    }

    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [hasMultiple, isPlaying, isHovered, isFocused, isIntersecting, isDocumentVisible, handleNext]);

  // Hide gallery entirely if no images exist (or if preview mode is off and real folder is empty)
  if (!items || total === 0) {
    return null;
  }

  const currentItem = items[currentIndex] || items[0];

  const previewBadgeLabel =
    currentItem.type === 'activity'
      ? 'Preview image: replace with your photograph'
      : 'Preview image: replace with your project visual';

  return (
    <div
      ref={containerRef}
      className={`my-4 border border-[#E5E4E0] bg-[#FFFFFF] rounded-sm p-3 sm:p-4 shadow-xs ${className}`}
      aria-roledescription="carousel"
      aria-label={config?.title || 'Visual gallery'}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {/* Stock Preview Notice Banner if item is stock fallback */}
      {currentItem.isPreview && (
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-sans text-[#8B1E3F] bg-[#8B1E3F]/5 border border-[#8B1E3F]/20 px-2.5 py-1 rounded-xs select-none">
          <Info className="w-3.5 h-3.5 shrink-0 text-[#8B1E3F]" />
          <span>{previewBadgeLabel}</span>
        </div>
      )}

      {/* Main Image Frame */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[360px] bg-[#F4F3EF] rounded-xs overflow-hidden border border-[#E5E4E0]/80 flex items-center justify-center">
        <img
          src={currentItem.src}
          alt={currentItem.alt}
          className="w-full h-full object-contain sm:object-cover transition-opacity duration-200"
          loading="lazy"
        />

        {/* Carousel Prev/Next Buttons (only if multiple images) */}
        {hasMultiple && (
          <div className="absolute inset-0 flex items-center justify-between p-2 pointer-events-none">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="pointer-events-auto p-1.5 rounded-xs bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#8B1E3F] border border-[#E5E4E0] shadow-xs transition-colors focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none"
              aria-label={`Previous image (${currentIndex === 0 ? total : currentIndex} of ${total})`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="pointer-events-auto p-1.5 rounded-xs bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#8B1E3F] border border-[#E5E4E0] shadow-xs transition-colors focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none"
              aria-label={`Next image (${currentIndex === total - 1 ? 1 : currentIndex + 2} of ${total})`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Controls & Pagination (Only when multiple images) */}
      {hasMultiple && (
        <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-[#666560] select-none pt-1">
          <div className="flex items-center gap-2">
            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xs border border-[#E5E4E0] bg-[#FAFAF8] hover:bg-[#F0EFEB] text-[#222220] transition-colors focus-visible:ring-1 focus-visible:ring-[#8B1E3F] focus-visible:outline-none text-[11px]"
              aria-label={isPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3 text-[#8B1E3F]" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-[#8B1E3F]" />
                  <span>Play</span>
                </>
              )}
            </button>

            {/* Slide Dots */}
            <div className="flex items-center gap-1.5 ml-1" role="tablist" aria-label="Slides">
              {items.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none ${
                    idx === currentIndex
                      ? 'bg-[#8B1E3F] w-4'
                      : 'bg-[#DEDAD4] hover:bg-[#A8A49E] w-2'
                  }`}
                  aria-label={`Go to slide ${idx + 1} of ${total}`}
                  aria-selected={idx === currentIndex}
                  role="tab"
                />
              ))}
            </div>
          </div>

          <span className="text-[12px] font-sans text-[#666560] tabular-nums" aria-live="polite">
            {currentIndex + 1} / {total}
          </span>
        </div>
      )}

      {/* Caption Area */}
      {(currentItem.caption || config?.caption) && (
        <p className="mt-2 text-xs sm:text-[13px] text-[#666560] italic leading-relaxed">
          {currentItem.caption || config?.caption}
        </p>
      )}
    </div>
  );
};
