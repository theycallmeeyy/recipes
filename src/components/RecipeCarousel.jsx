import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import RecipeCard from './RecipeCard';

const CARD_GAP = 24;

export default function RecipeCarousel({
  title,
  subtitle,
  recipes = [],
  favorites = [],
  onToggleFavorite,
  onOpenRecipe,
  emptyTitle = 'No recipes available',
  emptyMessage = 'There are no dishes to show right now.',
  ariaLabel,
  viewAllAction,
  viewAllLabel = 'View all'
}) {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const dragStartX = useRef(0);
  const startTranslate = useRef(0);
  const suppressClickRef = useRef(false);
  const isDraggingRef = useRef(false);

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
    if (viewportWidth < 560) return 1;
    if (viewportWidth < 900) return 2;
    if (viewportWidth < 1200) return 3;
    return 4;
  }, [viewportWidth]);

  const cardWidth = useMemo(() => {
    if (!viewportWidth) return 260;
    const availableWidth = viewportWidth - CARD_GAP * (visibleCount - 1);
    return Math.max(220, Math.min(260, availableWidth / visibleCount));
  }, [viewportWidth, visibleCount]);

  const maxIndex = Math.max(0, recipes.length - visibleCount);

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
    startTranslate.current = translateX;
    isDraggingRef.current = true;
    suppressClickRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDraggingRef.current) return;

    const delta = event.clientX - dragStartX.current;
    if (Math.abs(delta) > 8) {
      suppressClickRef.current = true;
    }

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
    if (isDraggingRef.current) {
      handlePointerUp();
    }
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

  const handleCardClick = (recipeId, event) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (onOpenRecipe) {
      onOpenRecipe(recipeId);
    }
  };

  if (!recipes.length) {
    return (
      <section className="section" aria-label={ariaLabel || title}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            {title && <h2 className="section-title">{title}</h2>}
            {viewAllAction && (
              <button type="button" className="text-link-btn" onClick={viewAllAction}>
                {viewAllLabel}
              </button>
            )}
          </div>
          <div className="empty-state animate-fade-in" style={{ maxWidth: '680px', margin: '0 auto' }}>
            <h3>{emptyTitle}</h3>
            <p>{emptyMessage}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" aria-label={ariaLabel || title}>
      <div className="container">
        <div className="section-header recipe-carousel-header">
          <div>
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle" style={{ marginTop: '12px' }}>{subtitle}</p>}
          </div>

          <div className="recipe-carousel-nav" aria-label="Recipe carousel controls">
            {viewAllAction && (
              <button type="button" className="text-link-btn" onClick={viewAllAction}>
                {viewAllLabel}
              </button>
            )}
            <button
              type="button"
              className="recipe-carousel-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous recipes"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="recipe-carousel-btn"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next recipes"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="recipe-carousel"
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
            ref={trackRef}
            className="recipe-carousel-track"
            style={{ transform: `translate3d(${translateX}px, 0, 0)`, transition: dragOffset ? 'none' : 'transform 260ms ease' }}
          >
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                className="recipe-carousel-slide"
                style={{ width: `${cardWidth}px`, marginRight: `${CARD_GAP}px` }}
              >
                <RecipeCard
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  onToggleFavorite={onToggleFavorite}
                  onClick={(event) => handleCardClick(recipe.id, event)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
