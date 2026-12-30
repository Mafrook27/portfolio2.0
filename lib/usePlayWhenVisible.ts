import { useEffect, useRef } from 'react';

// Runs a section's animations only while it is on screen.
// Off screen, CSS animations get paused through the "is-paused" class (see index.css)
// and SVG <animate> timelines are paused too. A section that has not been seen yet
// waits at its first frame, so its drawing starts when you scroll to it.
export const usePlayWhenVisible = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const setPlaying = (playing: boolean) => {
      element.classList.toggle('is-paused', !playing);
      element.querySelectorAll('svg').forEach((svg) => {
        if (playing) svg.unpauseAnimations();
        else svg.pauseAnimations();
      });
    };

    setPlaying(false);
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), {
      rootMargin: '80px 0px',
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
};
