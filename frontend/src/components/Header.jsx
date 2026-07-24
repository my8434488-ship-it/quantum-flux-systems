import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [{ label: 'Home', route: '/' }];
const CTA_LABEL = 'Get Started';

// The single app-wide auth surface is AuthModal (auth_pattern: "modal").
// Every auth trigger dispatches this exact derived event — never a local modal copy.
const openAuthModal = (mode) => {
  window.dispatchEvent(new CustomEvent('open:AuthModal', { detail: { mode } }));
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (route) => location.pathname === route;

  const handleAuth = (mode) => {
    setMobileOpen(false);
    openAuthModal(mode);
  };

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.07] bg-[rgba(6,9,14,0.72)] shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-[4.5rem] lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5"
          aria-label="AuroraSync AI — Home"
        >
          <span className="relative flex h-8 w-8 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#00f7ef,#003e81)] opacity-90 transition-transform duration-300 group-hover:scale-110" />
            <span className="absolute inset-0 rounded-full shadow-[0_0_16px_rgba(0,247,239,0.45)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          <span className="font-['Epilogue'] text-[1.05rem] font-bold tracking-tight text-white">
            AuroraSync <span className="text-[#00f7ef]">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.route}
              to={link.route}
              className={`relative py-1 font-['Inter'] text-sm font-medium transition-colors duration-200 ${
                isActive(link.route) ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {link.label}
              {isActive(link.route) && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#00f7ef]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <motion.button
            type="button"
            onClick={() => handleAuth('login')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="rounded-full px-5 py-2.5 font-['Inter'] text-sm font-medium text-white/70 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white"
          >
            Log in
          </motion.button>
          <motion.button
            type="button"
            onClick={() => handleAuth('signup')}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="rounded-full bg-[#00f7ef] px-6 py-2.5 font-['Inter'] text-sm font-semibold text-[#03222b] transition-all duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] hover:shadow-[0_0_28px_rgba(0,247,239,0.45)] hover:brightness-105"
          >
            {CTA_LABEL}
          </motion.button>
        </div>

        {/* Mobile hamburger */}
        <motion.button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          whileTap={{ scale: 0.9 }}
          className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/[0.08] md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Mobile drawer — same nav_links + primary CTA as desktop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.33, 1, 0.68, 1] }}
            className="overflow-hidden border-t border-white/[0.06] md:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.route}
                  to={link.route}
                  className={`block rounded-xl px-4 py-3 font-['Inter'] text-sm font-medium transition-colors duration-200 ${
                    isActive(link.route)
                      ? 'bg-white/[0.06] text-white'
                      : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.06] pt-4">
                <button
                  type="button"
                  onClick={() => handleAuth('login')}
                  className="w-full rounded-full border border-white/20 px-6 py-3 font-['Inter'] text-sm font-medium text-white transition-colors duration-200 hover:bg-white/[0.06]"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => handleAuth('signup')}
                  className="w-full rounded-full bg-[#00f7ef] px-6 py-3 font-['Inter'] text-sm font-semibold text-[#03222b] transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,247,239,0.4)] hover:brightness-105 active:scale-95"
                >
                  {CTA_LABEL}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
