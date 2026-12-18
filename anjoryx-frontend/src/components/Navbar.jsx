import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import Button from './Button';
import Logo from './Logo';
import { useTheme } from '../hooks/useTheme';
import { useActiveSection } from '../hooks/useActiveSection';
import { NAV_LINKS } from '../data/site';
import { products, STATUS } from '../data/products';

const iconButton =
  'flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-brand hover:text-brandText';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const section = useActiveSection(pathname === '/');
  const menuRef = useRef(null);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const isActive = (link) => {
    if (section) return link.section === section;
    return link.to !== '/' && pathname.startsWith(link.to);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  // Products dropdown: close on outside click or Escape
  useEffect(() => {
    if (!menu) return undefined;
    const onDown = (e) => !menuRef.current?.contains(e.target) && setMenu(false);
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      menuRef.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  // Mobile menu: lock scroll, keep focus inside the header, Escape closes
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const background = document.querySelectorAll('main, footer');
    background.forEach((el) => el.setAttribute('inert', ''));
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      background.forEach((el) => el.removeAttribute('inert'));
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-[60] border-b transition-[background-color,border-color] duration-300 ${
          scrolled && !open ? 'border-line bg-bg/90 backdrop-blur-md' : open ? 'border-line bg-bg' : 'border-transparent'
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
          <Link to="/" aria-label="ANJORYX Technologies, home" onClick={() => window.scrollTo({ top: 0 })}>
            <Logo />
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = isActive(link);
              const cls = `relative px-3.5 py-2.5 text-[0.95rem] font-medium transition-colors ${active ? 'text-ink' : 'text-body hover:text-ink'}`;
              const bar = active && <m.span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-brand" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} />;
              if (!link.menu) {
                return (
                  <Link key={link.to} to={link.to} className={cls} aria-current={pathname === link.to ? 'page' : undefined}>
                    {link.label}
                    {bar}
                  </Link>
                );
              }
              return (
                <div
                  key={link.to}
                  ref={menuRef}
                  className="relative flex items-center"
                  onMouseEnter={() => setMenu(true)}
                  onMouseLeave={() => setMenu(false)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(false)}
                >
                  <Link to={link.to} className={`${cls} !pr-1`} aria-current={pathname === link.to ? 'page' : undefined}>
                    {link.label}
                    {bar}
                  </Link>
                  <button
                    type="button"
                    className="flex h-10 w-7 items-center justify-center text-body hover:text-ink"
                    aria-label="Show products"
                    aria-expanded={menu}
                    aria-controls="products-menu"
                    onClick={() => setMenu((v) => !v)}
                  >
                    <ChevronDown size={15} aria-hidden="true" className={`transition-transform ${menu ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {menu && (
                      <m.div
                        id="products-menu"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3"
                      >
                        <ul className="rounded-xl border border-line bg-surface p-2 shadow-panel">
                          {products.map((p) => (
                            <li key={p.slug}>
                              <Link to={`/products/${p.slug}`} className="block rounded-lg px-3.5 py-3 hover:bg-wash">
                                <span className="flex items-center justify-between gap-2 font-semibold text-ink">
                                  {p.name}
                                  <span className={`text-xs ${p.status === 'demo' ? 'text-tealText' : 'text-body'}`}>{STATUS[p.status].short}</span>
                                </span>
                                <span className="block text-sm">{p.short}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={toggleTheme} aria-label={themeLabel} className={iconButton}>
              <ThemeIcon size={17} aria-hidden="true" />
            </button>
            <Button to="/contact" className="hidden sm:inline-flex">Contact Us</Button>
            <button
              ref={toggleRef}
              type="button"
              className={`${iconButton} lg:hidden`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 overflow-y-auto bg-bg lg:hidden"
          >
            <nav className="container-x flex flex-col pb-10 pt-24" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <div key={link.to} className="border-b border-line">
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`block py-4 font-display text-2xl font-semibold ${isActive(link) ? 'text-brandText' : 'text-ink'}`}
                  >
                    {link.label}
                  </Link>
                  {link.menu && (
                    <ul className="-mt-1 pb-3">
                      {products.map((p) => (
                        <li key={p.slug}>
                          <Link to={`/products/${p.slug}`} onClick={() => setOpen(false)} className="block py-2.5 pl-4 text-base">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <Button to="/contact" className="mt-8" onClick={() => setOpen(false)}>Contact Us</Button>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
