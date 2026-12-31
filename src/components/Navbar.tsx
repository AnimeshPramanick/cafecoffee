import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { getKolkataOpenStatus } from '../lib/hours';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Story', to: '/story' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Outlets', to: '/outlets' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState(() => getKolkataOpenStatus());
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(getKolkataOpenStatus()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ease-editorial ${
        scrolled
          ? 'bg-limewash/95 backdrop-blur-md border-b border-espresso/10 py-2.5 shadow-[0_6px_28px_-14px_rgba(30,23,19,0.18)]'
          : 'bg-limewash/90 backdrop-blur-sm py-3.5 border-b border-espresso/5'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14">
        {/* Authentic readable Craft Coffee original logo */}
        <Link to="/" className="group flex items-center gap-3 shrink-0" aria-label="Craft Coffee Kolkata Home">
          <BrandMark
            variant="wordmark"
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="hidden sm:block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-crema/85 leading-tight border-l border-espresso/15 pl-3">
            Kolkata
            <span className="block text-terracotta">7 Outlets</span>
          </span>
        </Link>

        {/* Desktop navigation with active route underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative text-[0.76rem] font-medium uppercase tracking-[0.15em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:bg-terracotta after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-terracotta after:w-full'
                    : 'text-espresso/80 hover:text-terracotta after:w-0 hover:after:w-full'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Status + CTA */}
        <div className="hidden md:flex items-center gap-3.5">
          <div className="hidden xl:flex items-center gap-2 rounded-full border border-espresso/15 bg-chalk/85 px-3.5 py-1.5 text-[0.68rem] font-mono tracking-[0.06em] text-espresso/80">
            <span
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? 'bg-botanical status-dot-pulse' : 'bg-terracotta'
              }`}
              aria-hidden="true"
            />
            <span>{status.label}</span>
          </div>
          <Link
            to="/outlets"
            className="inline-flex items-center justify-center rounded-full bg-espresso px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-chalk transition-all duration-300 hover:bg-cobalt"
          >
            Visit
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-espresso/15 bg-chalk/80 text-espresso"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile full drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute inset-x-0 top-full border-b border-espresso/15 bg-limewash backdrop-blur-lg px-6 pb-8 pt-6 shadow-xl"
          >
            <div className="mb-5 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-crema">
              <span
                className={`h-2 w-2 rounded-full ${status.isOpen ? 'bg-botanical' : 'bg-terracotta'}`}
                aria-hidden="true"
              />
              <span>Kolkata · 7 Outlets · {status.label}</span>
            </div>
            <nav className="flex flex-col divide-y divide-espresso/10" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-3.5 font-serif text-2xl transition-colors ${
                      isActive ? 'text-terracotta font-medium' : 'text-espresso hover:text-terracotta'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <Link
              to="/outlets"
              onClick={() => setMobileOpen(false)}
              className="mt-6 flex w-full items-center justify-center rounded-full bg-espresso py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-chalk"
            >
              Find an Outlet &amp; Reserve
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
