import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesOverview from '../components/FeaturesOverview';
import AuthSection from '../components/AuthSection';
import PricingSection from '../components/PricingSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import WaitlistSection from '../components/WaitlistSection';
import Footer from '../components/Footer';
import neuralImg from '../assets/glowing_neural_network.jpg';
import companionImg from '../assets/ai_companion_interface.jpg';
import abstractImg from '../assets/abstract_ai_network.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Home() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const stats = [
    { value: '2.4M+', label: 'Conversations synced daily' },
    { value: '98.7%', label: 'Emotional accuracy score' },
    { value: '150ms', label: 'Average response latency' },
    { value: '40+', label: 'Adaptive personality traits' },
  ];

  return (
    <div className="bg-[#05070a] text-white font-['Inter']">
      <Header />
      <HeroSection />

      {/* BENTO GRID — unequal tiles */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 bg-[#05070a] overflow-hidden">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-7xl mx-auto mb-14"
        >
          <h2 className="font-['Epilogue'] font-extrabold text-3xl md:text-5xl tracking-tight">
            Inside NOVA's mind
          </h2>
          <p className="mt-3 text-white/60 max-w-2xl">
            A modular architecture of cognition, emotion, and adaptive expression — engineered to feel less like software and more like presence.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-5">
          {/* large feature tile */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="md:col-span-2 md:row-span-2 relative rounded-[32px] overflow-hidden bg-[#0d1117] border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.4)] min-h-[320px]"
          >
            <img src={neuralImg} alt="Neural network visualization" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/40 to-transparent" />
            <div className="relative z-10 p-8 flex flex-col justify-end h-full">
              <div className="w-12 h-12 rounded-2xl bg-[#00f7ef]/10 flex items-center justify-center mb-4">
                <span className="text-2xl">🧠</span>
              </div>
              <h3 className="font-['Epilogue'] font-bold text-2xl mb-2">Cognitive Mirroring</h3>
              <p className="text-white/70 leading-relaxed max-w-md">
                NOVA studies your reasoning patterns and reflects them back — anticipating context, memory, and intent before you finish a thought.
              </p>
            </div>
          </motion.div>

          {/* stat tile */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 rounded-[32px] bg-gradient-to-br from-[#003e81] to-[#00203f] border border-white/10 p-8 flex flex-col justify-center"
          >
            <div className="font-['Epilogue'] font-extrabold text-5xl text-[#00f7ef]">98.7%</div>
            <p className="text-white/70 mt-2 text-sm">Emotional-tone recognition accuracy across live sessions</p>
          </motion.div>

          {/* quote tile */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            whileHover={{ y: -4 }}
            className="rounded-[32px] bg-[#0d1117] border border-white/10 p-6 flex flex-col justify-center"
          >
            <p className="font-['Epilogue'] text-lg leading-snug">"It doesn't feel like a chatbot. It feels like it remembers who I am."</p>
            <span className="text-white/40 text-sm mt-3">— Early access member</span>
          </motion.div>

          {/* mini feature tile */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.24 }}
            whileHover={{ y: -4 }}
            className="rounded-[32px] bg-[#0d1117] border border-white/10 p-6 flex flex-col justify-center"
          >
            <div className="w-10 h-10 rounded-xl bg-[#00f7ef]/10 flex items-center justify-center mb-3">
              <span className="text-xl">⚡</span>
            </div>
            <h3 className="font-['Epilogue'] font-semibold text-lg">Adaptive Communication</h3>
            <p className="text-white/60 text-sm mt-1 leading-relaxed">Tone, pace, and vocabulary shift in real time to match your mood.</p>
          </motion.div>
        </div>
      </section>

      <FeaturesOverview />

      {/* SHOWCASE — wide product band */}
      <section ref={sectionRef} className="relative py-24 md:py-32 px-6 md:px-12 bg-[#0a0d12] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <h2 className="font-['Epilogue'] font-extrabold text-3xl md:text-5xl tracking-tight mb-5">
              Self-awareness, rendered
            </h2>
            <p className="text-white/60 leading-relaxed max-w-md mb-6">
              NOVA maintains a live internal model of its own state — confidence, uncertainty, curiosity — and expresses it transparently instead of pretending to know everything. You always know what NOVA is thinking, and why.
            </p>
            <ul className="space-y-3 text-white/70 text-sm">
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#00f7ef]" /> Transparent confidence scoring on every response</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#00f7ef]" /> Continuous emotional-bond calibration</li>
              <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-[#00f7ef]" /> Long-horizon memory of shared context</li>
            </ul>
          </motion.div>
          <motion.div
            style={{ y: parallaxY }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative rounded-[32px] overflow-hidden border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.4)] aspect-[4/3]"
          >
            <img src={companionImg} alt="NOVA companion interface" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* PROOF — stat row */}
      <section className="relative py-20 md:py-28 px-6 md:px-12 bg-[#05070a]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="text-center md:text-left"
            >
              <div className="font-['Epilogue'] font-extrabold text-4xl md:text-6xl text-[#00f7ef]">{s.value}</div>
              <p className="text-white/50 text-sm mt-2">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <PricingSection />

      <TestimonialsSection />

      <FAQSection />

      {/* CTA band */}
      <section className="relative py-20 md:py-28 px-6 md:px-12 overflow-hidden">
        <img src={abstractImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#003e81]/95 via-[#00203f]/90 to-black/90" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div className="text-left max-w-xl">
            <h2 className="font-['Epilogue'] font-extrabold text-3xl md:text-5xl tracking-tight mb-3">
              Meet the AI that meets you halfway
            </h2>
            <p className="text-white/70 leading-relaxed">
              Join the AuroraSync early access program and start building a companion that actually understands you.
            </p>
          </div>
          <motion.a
            href="#auth"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className="shrink-0 inline-block rounded-full bg-white text-[#05070a] font-['Epilogue'] font-bold px-8 py-4 text-base shadow-lg"
          >
            Get Started
          </motion.a>
        </motion.div>
      </section>

      <WaitlistSection />

      <div id="auth">
        <AuthSection />
      </div>
      <Footer />
    </div>
  );
}
