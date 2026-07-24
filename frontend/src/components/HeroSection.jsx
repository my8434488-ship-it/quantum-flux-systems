import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Activity } from 'lucide-react';
import heroBg from '../assets/futuristic_technology_background.jpg';

const ACCENT = '#00f7ef';
const PRIMARY = '#003e81';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 16 } },
};

export default function HeroSection() {
  // Purely local "live" telemetry — no backend calls.
  const [sync, setSync] = useState(97.2);
  const [bars, setBars] = useState([42, 68, 55, 80, 61, 92, 74, 88, 57, 71, 84, 66]);

  useEffect(() => {
    const id = setInterval(() => {
      setSync((s) => Math.min(99.4, Math.max(94.6, s + (Math.random() - 0.5) * 0.7)));
      setBars((prev) => [...prev.slice(1), 35 + Math.round(Math.random() * 60)]);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const openAuth = () => {
    window.dispatchEvent(new CustomEvent('open:AuthModal'));
  };

  const scrollNext = () => {
    window.scrollBy({ top: window.innerHeight * 0.92, behavior: 'smooth' });
  };

  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={container}
      className="relative min-h-screen w-full overflow-hidden bg-[#04070f] font-['Inter']"
    >
      {/* Full-bleed cinematic backdrop */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04070f]/70 via-[#04070f]/35 to-[#04070f]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04070f]/85 via-[#04070f]/20 to-transparent" />
        {/* Ambient brand glows */}
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full blur-3xl" style={{ background: `${ACCENT}14` }} />
        <div className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full blur-3xl" style={{ background: `${PRIMARY}40` }} />
      </div>

      {/* Asymmetric content — oversized headline top-left */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 pt-28 pb-24 sm:px-10 lg:px-14">
        <motion.p
          variants={item}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.32em]"
          style={{ color: ACCENT }}
        >
          AuroraSync AI — Introducing NOVA
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-3xl font-['Epilogue'] text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          An AI that knows
          <span className="block" style={{ color: ACCENT }}>
            you back.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
        >
          NOVA is AuroraSync's companion intelligence — it mirrors how you think,
          bonds with how you feel, and adapts to how you speak. Every conversation
          makes it a little more yours.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <motion.button
            type="button"
            onClick={openAuth}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="group inline-flex items-center gap-2.5 rounded-[32px] px-8 py-3.5 text-sm font-semibold text-[#04070f] transition-all duration-300 hover:shadow-[0_0_44px_rgba(0,247,239,0.45)]"
            style={{ background: ACCENT }}
          >
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            type="button"
            onClick={scrollNext}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="inline-flex items-center gap-2 rounded-[32px] border border-white/25 bg-transparent px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
          >
            Explore NOVA
            <ChevronDown className="h-4 w-4" />
          </motion.button>
        </motion.div>
      </div>

      {/* Live metric tile — anchored bottom-right */}
      <motion.div
        variants={item}
        className="absolute bottom-8 right-6 z-10 hidden w-72 rounded-[32px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl sm:right-10 md:block lg:right-14"
        style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.35)' }}
        whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,247,239,0.18)' }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60">
            Neural Sync · Live
          </span>
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
              style={{ background: ACCENT }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ background: ACCENT }}
            />
          </span>
        </div>

        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="font-['Epilogue'] text-4xl font-extrabold text-white">
            {sync.toFixed(1)}
          </span>
          <span className="text-sm font-medium text-white/50">%</span>
        </div>

        {/* Sparkline */}
        <div className="mt-4 flex h-12 items-end gap-1.5">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-full transition-all duration-700 ease-out"
              style={{
                height: `${h}%`,
                background: ACCENT,
                opacity: 0.25 + (i / bars.length) * 0.75,
              }}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-white/55">
          <Activity className="h-3.5 w-3.5" style={{ color: ACCENT }} />
          Mirroring cadence stable
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={scrollNext}
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-6 z-10 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-white/50 transition-colors duration-300 hover:text-white sm:left-10 lg:left-14"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
        Scroll
      </motion.button>
    </motion.section>
  );
}
