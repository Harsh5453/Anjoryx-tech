import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Scrolls to the top on a new page, or to the target of a #hash link. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if (hash) {
      // Lazy pages may not be in the DOM yet, so retry for a moment.
      let tries = 0;
      let timer;
      const find = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) el.scrollIntoView({ block: 'start' });
        else if (tries++ < 20) timer = setTimeout(find, 60);
      };
      find();
      return () => clearTimeout(timer);
    }
    // Back and forward keep the browser's own scroll restoration.
    if (navType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash, navType]);

  return null;
}
