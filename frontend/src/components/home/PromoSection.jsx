import { useEffect, useRef, useState } from "react";
import "./PromoSection.css";

const AUTO_SLIDE_MS = 3000; // time between automatic slides (also the fill time)
const PAUSE_AFTER_TOUCH_MS = 5000; // pause after the user touches the row
const SETTLE_MS = 150; // wait after scrolling stops before resetting the loop

// Set to false only to test autoplay on a computer that has "reduce motion"
// turned on. It must be true in the version we submit.
const RESPECT_REDUCED_MOTION = true;

function canAutoplay() {
  if (!RESPECT_REDUCED_MOTION) return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Distance from the start of one card to the start of the next card.
function getStep(list) {
  const firstCard = list.firstElementChild;
  if (!firstCard) return 0;
  const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
  return firstCard.offsetWidth + gap;
}

function PromoSection({ promotions }) {
  const total = promotions.length;
  const [activeIndex, setActiveIndex] = useState(0);
  // loop = the cards are repeated once, so the row can keep sliding forward
  // from the last card back to the first, like Flipkart's banner.
  const [loop, setLoop] = useState(true);
  const [autoplayEnabled] = useState(canAutoplay);
  const listRef = useRef(null);
  // Time of the user's last touch, drag, click or scroll (-Infinity = never).
  const lastTouchRef = useRef(-Infinity);
  const settleTimerRef = useRef(0);

  // The real cards, followed by a copy of them when looping.
  const slides = [
    ...promotions.map((promo) => ({ promo, isClone: false })),
    ...(loop ? promotions.map((promo) => ({ promo, isClone: true })) : []),
  ];

  // Remember when the user last touched, dragged or clicked the row.
  function markInteraction(event) {
    lastTouchRef.current = event.timeStamp;
  }

  // Work out which card is first in view, so the right dot becomes the pill.
  function handleScroll(event) {
    const list = event.currentTarget;
    const step = getStep(list);
    if (!step || total === 0) return;

    setActiveIndex(Math.round(list.scrollLeft / step) % total);

    // When the row stops inside the copied cards, jump back by one full set.
    // The copy looks identical to the original, so the jump cannot be seen.
    clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      const loopWidth = total * step;
      if (list.scrollLeft >= loopWidth - step / 2) {
        list.scrollLeft -= loopWidth;
      }
    }, SETTLE_MS);
  }

  // Clicking a dot slides to that card (useful with a mouse on desktop).
  function goToSlide(event, index) {
    const list = listRef.current;
    if (!list) return;

    markInteraction(event);
    list.scrollTo({ left: index * getStep(list), behavior: "smooth" });
  }

  // Decide whether the cards need to loop: only when they do not all fit.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    function measure() {
      const step = getStep(list);
      const firstCard = list.firstElementChild;
      if (!step || !firstCard) return;

      const gap = step - firstCard.offsetWidth;
      const oneSetWidth = total * step - gap;
      setLoop(oneSetWidth > list.clientWidth + 1);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(list);

    return () => observer.disconnect();
  }, [total]);

  // Stop the loop-reset timer when the component goes away.
  useEffect(() => {
    return () => clearTimeout(settleTimerRef.current);
  }, []);

  // Slide automatically. This restarts every time the active card changes
  // (that is why activeIndex is listed below), so it stays in step with the
  // progress fill, which also restarts at that moment.
  useEffect(() => {
    if (!autoplayEnabled || !loop) return;

    let timer;

    function tick() {
      const list = listRef.current;
      if (!list) return;

      // Wait if the user touched the row recently.
      const wait =
        PAUSE_AFTER_TOUCH_MS - (performance.now() - lastTouchRef.current);
      if (wait > 0) {
        timer = setTimeout(tick, wait);
        return;
      }

      const step = getStep(list);
      if (!step) return;

      list.scrollTo({ left: list.scrollLeft + step, behavior: "smooth" });

      timer = setTimeout(tick, AUTO_SLIDE_MS);
    }

    timer = setTimeout(tick, AUTO_SLIDE_MS);

    return () => clearTimeout(timer);
  }, [autoplayEnabled, loop, activeIndex]);

  if (total === 0) return null;

  const currentIndex = Math.min(activeIndex, total - 1);

  return (
    <section className="promo-section">
      <div className="container">
                <div className="promo-section-header">
          <h2>Special Offers</h2>
          <p>Deals and collections picked for you</p>
        </div>

        <div
          className="promo-grid"
          ref={listRef}
          onScroll={handleScroll}
          onPointerDown={markInteraction}
          onTouchMove={markInteraction}
          onWheel={markInteraction}
        >
          {slides.map(({ promo, isClone }) => (
            <article
              key={isClone ? `${promo.id}-copy` : promo.id}
              className="promo-card"
              inert={isClone}
            >
              <img src={promo.image} alt="" className="promo-image" />

              <div className="promo-content">
                <h3>{promo.title}</h3>
                <p>{promo.text}</p>
                <button type="button" className="promo-button">
                  {promo.buttonLabel}
                </button>
              </div>
            </article>
          ))}
        </div>

        {loop && total > 1 && (
          <div className="promo-dots">
            {promotions.map((promo, index) => (
              <button
                key={promo.id}
                type="button"
                className={`promo-dot ${index === currentIndex ? "active" : ""}`}
                aria-label={`Show offer ${index + 1}: ${promo.title}`}
                aria-current={index === currentIndex ? "true" : undefined}
                onClick={(event) => goToSlide(event, index)}
              >
                {index === currentIndex && (
                  <span
                    key={currentIndex}
                    className={`promo-dot-fill ${
                      autoplayEnabled ? "running" : ""
                    }`}
                    style={
                      autoplayEnabled
                        ? { animationDuration: `${AUTO_SLIDE_MS}ms` }
                        : undefined
                    }
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PromoSection;