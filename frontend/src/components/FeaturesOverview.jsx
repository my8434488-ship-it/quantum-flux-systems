import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Heart, MessageCircle, Eye, Activity, Sparkles } from 'lucide-react';
import neuralImg from '../assets/glowing_neural_network.jpg';
import interfaceImg from '../assets/ai_companion_interface.jpg';

const ICON_POOL = [Brain, Heart, MessageCircle, Eye, Activity, Sparkles];

const DEFAULT_FEATURES = [
  {
    key: 'cognitive-mirroring',
    title: 'Cognitive Mirroring',
    description:
      'NOVA builds a living model of how you think — your patterns, preferences, and goals — and reflects them back with precision. Every response feels like it came from someone who truly knows you.',
    icon: Brain,
  },
  {
    key: 'emotional-bonding',
    title: 'Emotional Bonding',
    description:
      'Tone, pacing, and memory of what matters to you. NOVA recognizes emotional shifts and responds with a continuity that deepens over time.',
    icon: Heart,
  },
  {
    key: 'adaptive-communication',
    title: 'Adaptive Communication',
    description:
      'From terse bullet points to long-form reflection, NOVA reshapes its voice to match yours — across every conversation, in real time.',
    icon: MessageCircle,
  },
  {
    key: 'self-awareness',
    title: 'Self-Awareness',
    description:
      'NOVA reasons about its own responses, explains its thinking, and refines itself with every exchange you share.',
    icon: Eye,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const tileBase =
  'group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-[border-color,box-shadow,background-color] duration-300 hover:border-[rgba(0,247,239,0.35)] hover:shadow-[0_0_50px_rgba(0,247,239,0.12)] hover:bg-white/[0.06]';

function IconChip({ Icon = Sparkles, large = false }) {
  const IconComponent = typeof Icon === 'function' ? Icon : Sparkles;
  return (
    <div
      className={`flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 ${
        large ? 'h-14 w-14' : 'h-11 w-11'
      }`}
    >
      <IconComponent className={large ? 'h-7 w-7' : 'h-5 w-5'} style={{ color: '#00f7ef' }} strokeWidth={1.75} />
    </div>
  );
}

function SignalBars({ reduced }) {
  const bars = [0.45, 0.8, 0.55, 1, 0.7, 0.9, 0.5];
  return (
    <div className="flex h-10 items-end gap-1.5" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-1.5 rounded-full"
          style={{ height: `${h * 100}%`, background: 'linear-gradient(180deg, #00f7ef 0%, #003e81 100%)', transformOrigin: 'bottom' }}
          animate={reduced ? undefined : { scaleY: [0.35, 1, 0.5, 0.85, 0.35] }}
          transition={reduced ? undefined : { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.18 }}
        />
      ))}
    </div>
  );
}

export default function FeaturesOverview({ features }) {
  const reduced = useReducedMotion();
  const items = (Array.isArray(features) && features.length > 0 ? features : DEFAULT_FEATURES).map((f, i) => ({
    key: f?.key ?? f?.title ?? `feature-${i}`,
    title: f?.title ?? 'Capability',
    description: f?.description ?? '',
    Icon: typeof f?.icon === 'function' ? f.icon : ICON_POOL[i % ICON_POOL.length],
  }));

  const [primary, ...rest] = items;
  const small = rest.slice(0, 3);
  const PrimaryIcon = primary?.Icon ?? Brain;

  return (
    <section id="features" className="relative w-full overflow-hidden bg-[#050810] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      {/* ambient glow accents */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#003e81] opacity-30 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#00f7ef] opacity-[0.07] blur-[160px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-['Inter'] text-xs font-semibold uppercase tracking-[0.2em] text-[#00f7ef]">
            Capabilities
          </p>
          <h2 className="mt-4 font-['Epilogue'] text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            An intelligence that knows you.
          </h2>
          <p className="mt-5 font-['Inter'] text-base font-normal leading-relaxed text-white/60">
            Four interwoven systems give NOVA a depth no ordinary assistant can reach — a companion that learns, feels, and grows alongside you.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {/* Large feature tile — spans 2 cols x 2 rows */}
          {primary && (
            <motion.article
              variants={item}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`${tileBase} min-h-[440px] md:col-span-2 lg:row-span-2`}
            >
              <img
                src={neuralImg}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-40 transition-opacity duration-500 group-hover:opacity-55"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/70 to-[#050810]/20" />
              <div className="relative flex h-full flex-col justify-end p-8 lg:p-10">
                <IconChip Icon={PrimaryIcon} large />
                <h3 className="mt-6 font-['Epilogue'] text-3xl font-bold text-white lg:text-4xl">
                  {primary.title}
                </h3>
                <p className="mt-4 max-w-xl font-['Inter'] text-base leading-relaxed text-white/65">
                  {primary.description}
                </p>
                <div className="mt-8 flex items-end justify-between gap-6 border-t border-white/10 pt-6">
                  <div>
                    <p className="font-['Epilogue'] text-2xl font-bold text-white">Live</p>
                    <p className="mt-1 font-['Inter'] text-xs font-medium uppercase tracking-[0.16em] text-white/45">
                      Cognitive signal — always listening, always learning
                    </p>
                  </div>
                  <SignalBars reduced={reduced} />
                </div>
              </div>
            </motion.article>
          )}

          {/* Small feature tiles */}
          {small.map((f) => (
            <motion.article
              key={f.key}
              variants={item}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`${tileBase} min-h-[210px] p-7`}
            >
              <IconChip Icon={f.Icon} />
              <h3 className="mt-5 font-['Epilogue'] text-xl font-bold text-white">{f.title}</h3>
              <p className="mt-3 font-['Inter'] text-sm leading-relaxed text-white/60">{f.description}</p>
            </motion.article>
          ))}

          {/* Stat tile */}
          <motion.article
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className={`${tileBase} flex min-h-[210px] flex-col justify-between p-7`}
          >
            <p className="font-['Inter'] text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              One continuous model
            </p>
            <div>
              <p className="font-['Epilogue'] text-5xl font-extrabold leading-none text-white">
                24<span className="text-[#00f7ef]">/</span>7
              </p>
              <p className="mt-3 font-['Inter'] text-sm leading-relaxed text-white/60">
                NOVA never resets. Context carries across every session, so the relationship picks up exactly where you left off.
              </p>
            </div>
          </motion.article>

          {/* Quote / image tile */}
          <motion.article
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className={`${tileBase} min-h-[210px]`}
          >
            <img
              src={interfaceImg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-30 transition-opacity duration-500 group-hover:opacity-45"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/60 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-7">
              <Sparkles className="h-5 w-5" style={{ color: '#00f7ef' }} strokeWidth={1.75} />
              <p className="mt-4 font-['Epilogue'] text-lg font-bold leading-snug text-white">
                “It doesn’t just answer — it remembers why you asked.”
              </p>
              <p className="mt-3 font-['Inter'] text-xs font-medium uppercase tracking-[0.16em] text-white/45">
                Early access member
              </p>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
