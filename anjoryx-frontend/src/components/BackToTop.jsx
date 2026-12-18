import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function toTop() {
    window.scrollTo({ top: 0 });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }

  return (
    <AnimatePresence>
      {show && (
        <m.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink shadow-panel hover:border-brand hover:text-brandText sm:bottom-6 sm:right-6"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
