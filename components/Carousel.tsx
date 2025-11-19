"use client";
import { useEffect, useRef, useState } from "react";

type CarouselProps = {
  items: React.ReactNode[];
  ariaLabel?: string;
  autoPlay?: boolean;
  interval?: number; // ms
};

export default function Carousel({ items, ariaLabel = "Carrousel", autoPlay = false, interval = 5000 }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const count = items.length;
  const timerRef = useRef<number | null>(null);

  function goTo(i: number) { setIndex((i + count) % count); }
  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  useEffect(() => {
    if (!autoPlay || count <= 1) return;
    timerRef.current && window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => { setIndex((i) => (i + 1) % count); }, interval);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, [autoPlay, interval, count]);

  // Touch/swipe support
  const startX = useRef<number | null>(null);
  const deltaX = useRef(0);

  function onTouchStart(e: React.TouchEvent) {
    startX.current = e.touches[0].clientX;
    deltaX.current = 0;
  }
  function onTouchMove(e: React.TouchEvent) {
    if (startX.current == null) return;
    deltaX.current = e.touches[0].clientX - startX.current;
  }
  function onTouchEnd() {
    const threshold = 50; // px
    if (Math.abs(deltaX.current) > threshold) {
      if (deltaX.current < 0) next(); else prev();
    }
    startX.current = null; deltaX.current = 0;
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") { next(); }
    if (e.key === "ArrowLeft") { prev(); }
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      <div
        className="carousel-viewport"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        aria-live="off"
      >
        <div className="carousel-track" style={{ width: `${count * 100}%`, transform: `translateX(-${index * (100 / count)}%)` }}>
          {items.map((item, i) => (
            <div className="carousel-slide" key={i} aria-roledescription="slide" aria-label={`${i + 1} sur ${count}`}>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      {count > 1 && (
        <>
          <button type="button" className="carousel-btn prev" aria-label="Précédent" onClick={prev}>‹</button>
          <button type="button" className="carousel-btn next" aria-label="Suivant" onClick={next}>›</button>
          <div className="carousel-dots" role="tablist" aria-label="Navigation du carrousel">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`carousel-dot ${i === index ? "active" : ""}`}
                aria-label={`Aller à la diapositive ${i + 1}`}
                aria-selected={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
