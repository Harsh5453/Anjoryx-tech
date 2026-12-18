import { useEffect, useState } from 'react';

/** Which `data-nav` section is crossing the upper part of the screen. */
export function useActiveSection(enabled) {
  const [active, setActive] = useState('home');

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = 'home';
      document.querySelectorAll('[data-nav]').forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.dataset.nav;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return enabled ? active : null;
}
