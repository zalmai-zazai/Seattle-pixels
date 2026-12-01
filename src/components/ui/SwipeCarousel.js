import { Children, useCallback, useEffect, useRef, useState } from "react";

/**
 * Swipeable, scroll-snapping carousel with dots + arrows.
 * On large screens it can turn into a plain grid (`gridOnDesktop`).
 */
export default function SwipeCarousel({
  children,
  gridOnDesktop = true,
  autoPlay = 0,
  label = "carousel",
  itemClassName = "w-[85%] sm:w-[60%]",
}) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = Children.count(children);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const item = track.children[i];
    if (item) track.scrollTo({ left: item.offsetLeft - track.offsetLeft - 20, behavior: "smooth" });
  }, []);

  // Track which slide is centred
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((el, i) => {
        const mid = el.offsetLeft - track.offsetLeft + el.clientWidth / 2;
        const d = Math.abs(mid - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Optional auto-advance (pauses on touch/hover, only when it is a carousel)
  useEffect(() => {
    if (!autoPlay || paused) return;
    const track = trackRef.current;
    const id = setInterval(() => {
      if (!track || track.scrollWidth <= track.clientWidth + 4) return;
      goTo((active + 1) % count);
    }, autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, paused, active, count, goTo]);

  const desktopGrid = gridOnDesktop
    ? "lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
    : "";

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerDown={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 ${desktopGrid}`}
      >
        {Children.map(children, (child, i) => (
          <div
            key={i}
            className={`shrink-0 snap-center transition-all duration-500 ${itemClassName} ${
              gridOnDesktop ? "lg:w-auto" : ""
            } ${i === active ? "scale-100 opacity-100" : "scale-[0.96] opacity-70"} ${
              gridOnDesktop ? "lg:scale-100 lg:opacity-100" : ""
            }`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Dots + arrows */}
      <div className={`mt-4 flex items-center justify-center gap-4 ${gridOnDesktop ? "lg:hidden" : ""}`}>
        <button
          onClick={() => goTo(Math.max(active - 1, 0))}
          className="btn btn-circle btn-sm btn-ghost border border-base-300"
          aria-label="Previous"
          disabled={active === 0}
        >
          ‹
        </button>
        <div className="flex gap-1.5">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-primary" : "w-2 bg-base-content/20"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => goTo(Math.min(active + 1, count - 1))}
          className="btn btn-circle btn-sm btn-ghost border border-base-300"
          aria-label="Next"
          disabled={active === count - 1}
        >
          ›
        </button>
      </div>
    </div>
  );
}
