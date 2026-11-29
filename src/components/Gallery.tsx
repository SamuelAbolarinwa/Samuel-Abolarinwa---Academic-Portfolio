import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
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
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPlaying = !prefersReducedMotion;

  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(true);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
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

  // Monitor intersection so offscreen galleries do not run background timers,
  // while preloading all slides once the gallery approaches the viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasBeenVisible(true);
        }
      },
      { threshold: 0.05, rootMargin: '200px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  }, [total]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  }, [total]);

  // Autoplay timer effect: runs when hasMultiple, isPlaying, and not paused by hover/keyboard-focus/offscreen
  useEffect(() => {
    if (!hasMultiple || !isPlaying || isHovered || isKeyboardFocused || !isIntersecting || !isDocumentVisible) {
      return;
    }

    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [hasMultiple, isPlaying, isHovered, isKeyboardFocused, isIntersecting, isDocumentVisible, handleNext, currentIndex]);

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
      onFocus={(e) => {
        if (e.target instanceof HTMLElement && e.target.matches(':focus-visible')) {
          setIsKeyboardFocused(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsKeyboardFocused(false);
        }
      }}
    >
      {/* Stock Preview Notice Banner if item is stock fallback */}
      {currentItem.isPreview && (
        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-sans text-[#8B1E3F] bg-[#8B1E3F]/5 border border-[#8B1E3F]/20 px-2.5 py-1 rounded-xs select-none">
          <Info className="w-3.5 h-3.5 shrink-0 text-[#8B1E3F]" />
          <span>{previewBadgeLabel}</span>
        </div>
      )}

      {/* Main Image Frame with layered fade-in / fade-out crossfade */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[360px] bg-[#F4F3EF] rounded-xs overflow-hidden border border-[#E5E4E0]/80">
        {items.map((item, idx) => {
          const isActive = idx === currentIndex;
          return (
            <img
              key={item.filename}
              src={item.src}
              alt={item.alt}
              aria-hidden={!isActive}
              loading={idx === 0 || hasBeenVisible ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-contain sm:object-cover transition-opacity ease-in-out ${
                prefersReducedMotion ? 'duration-0' : 'duration-500'
              } ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
            />
          );
        })}

        {/* Carousel Prev/Next Buttons (only if multiple images) */}
        {hasMultiple && (
          <div className="absolute inset-0 z-20 flex items-center justify-between px-2.5 sm:px-3 pointer-events-none">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-[#FFFFFF]/50 hover:bg-[#FFFFFF] focus-visible:bg-[#FFFFFF] text-[#8B1E3F] border border-[#E5E4E0]/60 hover:border-[#E5E4E0] opacity-45 hover:opacity-100 focus-visible:opacity-100 hover:shadow-sm transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none cursor-pointer"
              aria-label={`Previous image (${currentIndex === 0 ? total : currentIndex} of ${total})`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-[#FFFFFF]/50 hover:bg-[#FFFFFF] focus-visible:bg-[#FFFFFF] text-[#8B1E3F] border border-[#E5E4E0]/60 hover:border-[#E5E4E0] opacity-45 hover:opacity-100 focus-visible:opacity-100 hover:shadow-sm transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none cursor-pointer"
              aria-label={`Next image (${currentIndex === total - 1 ? 1 : currentIndex + 2} of ${total})`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Pagination & Counter (Only when multiple images) */}
      {hasMultiple && (
        <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-[#666560] select-none pt-1">
          {/* Slide Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-[#8B1E3F] focus-visible:outline-none ${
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
