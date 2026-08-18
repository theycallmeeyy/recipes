import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CARD_GAP = 20;

export default function CategoryCarousel({
  title,
  subtitle,
  categories = [],
  onSelectCategory,
  ariaLabel
}) {
  const containerRef = useRef(null);
  const dragStartX = useRef(0);
  const isDraggingRef = useRef(false);
  const suppressClickRef = useRef(false);

  const [viewportWidth, setViewportWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  useEffect(() => {
    const updateViewport = () => setViewportWidth(containerRef.current?.clientWidth || 0);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const visibleCount = useMemo(() => {
    if (!viewportWidth) return 1;
    if (viewportWidth < 520) return 1;
    if (viewportWidth < 760) return 2;
    if (viewportWidth < 1100) return 3;
    return 4;
  }, [viewportWidth]);

  const cardWidth = useMemo(() => {
    if (!viewportWidth) return 160;
    const availableWidth = viewportWidth - CARD_GAP * (visibleCount - 1);
    return Math.max(140, Math.min(180, availableWidth / visibleCount));
  }, [viewportWidth, visibleCount]);

  const maxIndex = Math.max(0, categories.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const translateX = -(currentIndex * (cardWidth + CARD_GAP)) + dragOffset;
  const clampIndex = (value) => Math.min(maxIndex, Math.max(0, value));

  const handlePrev = () => {
    setCurrentIndex((prev) => clampIndex(prev - 1));
    setDragOffset(0);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => clampIndex(prev + 1));
    setDragOffset(0);
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragStartX.current = event.clientX;
    isDraggingRef.current = true;
    suppressClickRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDraggingRef.current) return;
    const delta = event.clientX - dragStartX.current;
    if (Math.abs(delta) > 8) suppressClickRef.current = true;
    setDragOffset(delta);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;

    const threshold = cardWidth * 0.2;
    const nextIndex = clampIndex(
      dragOffset > threshold ? currentIndex - 1 : dragOffset < -threshold ? currentIndex + 1 : currentIndex
    );

    setCurrentIndex(nextIndex);
    setDragOffset(0);
    isDraggingRef.current = false;
  };

  const handlePointerLeave = () => {
    if (isDraggingRef.current) handlePointerUp();
  };

  const handleWheel = (event) => {
    if (Math.abs(event.deltaX) < 10 && Math.abs(event.deltaY) < 10) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      event.preventDefault();
      if (event.deltaX > 0) handlePrev();
      else handleNext();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    }
  };

  const handleCardClick = (categoryName, event) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (onSelectCategory) onSelectCategory(categoryName);
  };

  return (
    <section className="section bg-white" style={{ borderBottom: '1px solid var(--border-color)' }} aria-label={ariaLabel || title}>
      <div className="container">
        <div className="section-header text-center category-carousel-header">
          <div>
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle" style={{ margin: '12px auto 0 auto' }}>{subtitle}</p>}
          </div>

          <div className="recipe-carousel-nav" aria-label="Category carousel controls">
            <button type="button" className="recipe-carousel-btn" onClick={handlePrev} disabled={currentIndex === 0} aria-label="Previous categories">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="recipe-carousel-btn" onClick={handleNext} disabled={currentIndex >= maxIndex} aria-label="Next categories">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="recipe-carousel category-carousel"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label={ariaLabel || title}
          style={{ touchAction: 'pan-y' }}
        >
          <div
            className="recipe-carousel-track"
            style={{ transform: `translate3d(${translateX}px, 0, 0)`, transition: dragOffset ? 'none' : 'transform 260ms ease' }}
          >
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="category-carousel-slide"
                style={{ width: `${cardWidth}px`, marginRight: `${CARD_GAP}px` }}
                onClick={(event) => handleCardClick(cat.name, event)}
              >
                <div
                  className="category-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectCategory?.(cat.name)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCategory?.(cat.name);
                    }
                  }}
                >
                  <div className="category-icon-wrapper">
                    <span style={{ fontSize: '32px' }}>{cat.icon}</span>
                  </div>
                  <div className="category-name">{cat.name}</div>
                  <div className="category-count">{cat.count} {cat.count === 1 ? 'Recipe' : 'Recipes'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
