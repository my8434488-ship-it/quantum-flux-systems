import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "It doesn't feel like a chatbot. It feels like it remembers who I am, even weeks later.",
    name: 'Maya R.',
    role: 'Early access member',
    initials: 'MR',
  },
  {
    quote: 'The way NOVA shifts its tone to match my mood is genuinely unsettling in a good way. It just gets it.',
    name: 'Daniel K.',
    role: 'Product designer',
    initials: 'DK',
  },
  {
    quote: 'Transparent confidence scoring changed how I trust AI answers. I always know when NOVA is unsure.',
    name: 'Priya S.',
    role: 'Beta tester',
    initials: 'PS',
  },
  {
    quote: 'Setup took two minutes and it already felt personal by the end of the first conversation.',
    name: 'Owen T.',
    role: 'Early access member',
    initials: 'OT',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function TestimonialsSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-[#0a0d12]" aria-label="Customer testimonials">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-3xl mx-auto mb-14 text-center"
      >
        <h2 className="font-['Epilogue'] font-extrabold text-3xl md:text-5xl tracking-tight">
          Loved by early users
        </h2>
        <p className="mt-3 text-white/60">
          Real feedback from people who've spent time getting to know NOVA.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="rounded-[32px] bg-[#0d1117] border border-white/10 p-8 flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
          >
            <p className="font-['Epilogue'] text-lg leading-relaxed text-white/90 mb-6">
              "{t.quote}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#00f7ef] to-[#003e81] flex items-center justify-center font-['Epilogue'] font-bold text-sm text-[#05070a]">
                {t.initials}
              </div>
              <div>
                <div className="font-['Epilogue'] font-semibold text-sm text-white">{t.name}</div>
                <div className="text-white/50 text-xs">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
