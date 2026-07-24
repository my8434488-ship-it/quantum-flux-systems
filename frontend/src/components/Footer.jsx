import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import footerBg from '../assets/abstract_ai_network.jpg';

// footer_links from src/_spec/design.json (exact labels + routes, in order)
const FOOTER_LINKS = [{ label: 'Home', route: '/' }];

export default function Footer() {
  const year = new Date().getFullYear();

  // primary_cta.target_route is "#auth-modal" — open the shared AuthModal
  // via the derived event contract (no props needed on the modal).
  const openAuthModal = () => {
    window.dispatchEvent(new CustomEvent('open:AuthModal'));
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative overflow-hidden border-t border-white/10 bg-[#04070f] font-['Inter']"
    >
      {/* Ambient backdrop — faint network imagery under a dark gradient veil */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={footerBg}
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04070f] via-[#04070f]/85 to-[#04070f]" />
        <div className="absolute -top-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-[#00f7ef]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10">
        {/* Big-CTA block — oversized headline anchors the page */}
        <div className="flex flex-col items-start gap-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#00f7ef]">
            <Sparkles className="h-4 w-4" />
            AuroraSync AI
          </span>

          <h2 className="max-w-3xl font-['Epilogue'] text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            Meet NOVA.
            <span className="block text-white/50">
              A companion that knows you.
            </span>
          </h2>

          <motion.button
            type="button"
            onClick={openAuthModal}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="group inline-flex items-center gap-3 rounded-full bg-[#00f7ef] px-8 py-3 text-sm font-semibold text-[#02131a] transition-all duration-300 hover:shadow-[0_0_48px_rgba(0,247,239,0.4)] active:scale-95"
          >
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </div>

        {/* Bottom bar — minimal links + copyright */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-8">
            {FOOTER_LINKS.map((l) => (
              <Link
                key={l.route + l.label}
                to={l.route}
                className="text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openAuthModal}
              className="text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white"
            >
              Sign in
            </button>
          </div>

          <p className="text-xs font-medium text-white/40">
            © {year} AuroraSync AI. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
