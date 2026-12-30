import { useEffect, useRef } from 'react';

const SHOW_AGAIN_AFTER_MS = 260;
const ALWAYS_SHOW_NEAR_TOP_PX = 80;

// Fades the navigation bar out while the page scrolls and brings it back
// a moment after scrolling stops. It toggles a class, so React does not re-render.
// The bar stays put while the mouse is over it or focus is inside it.
export const useFadeWhileScrolling = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const isInUse = () => bar.matches(':hover') || bar.contains(document.activeElement);

    const onScroll = () => {
      if (window.scrollY < ALWAYS_SHOW_NEAR_TOP_PX || isInUse()) {
        bar.classList.remove('is-away');
        return;
      }
      bar.classList.add('is-away');
      clearTimeout(timer);
      timer = setTimeout(() => bar.classList.remove('is-away'), SHOW_AGAIN_AFTER_MS);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
    };
  }, []);

  return ref;
};
