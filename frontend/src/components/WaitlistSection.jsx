import { motion } from 'framer-motion';
import { useState } from 'react';
import * as Icons from 'lucide-react';

export default function WaitlistSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  const CheckIcon = Icons?.CheckCircle2 || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const ArrowIcon = Icons?.ArrowRight || Icons.HelpCircle;

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      setStatus('error');
      return;
    }
    setError('');
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 900);
  };

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-[#0a0d12]" aria-label="Join the waitlist">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-3xl mx-auto text-center rounded-[32px] bg-gradient-to-br from-[#003e81] to-[#00203f] border border-white/10 px-6 py-14 md:px-16 md:py-20"
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#00f7ef]/10 flex items-center justify-center mb-6">
          <MailIcon className="w-6 h-6 text-[#00f7ef]" />
        </div>

        <h2 className="font-['Epilogue'] font-extrabold text-3xl md:text-5xl tracking-tight">
          Join the NOVA waitlist
        </h2>
        <p className="mt-3 text-white/70 max-w-xl mx-auto">
          Be first to know when new NOVA capabilities go live. No spam — just meaningful updates.
        </p>

        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="mt-8 flex items-center justify-center gap-3 text-[#00f7ef] font-['Epilogue'] font-semibold text-lg"
          >
            <CheckIcon className="w-6 h-6" />
            You're on the list — we'll be in touch soon.
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row items-stretch gap-3 max-w-md mx-auto"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="you@example.com"
              aria-label="Email address"
              className="flex-1 rounded-full bg-white/5 border border-white/15 px-5 py-3.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#00f7ef]/60 transition-colors"
            />
            <motion.button
              type="submit"
              disabled={status === 'loading'}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#05070a] font-['Epilogue'] font-bold px-6 py-3.5 text-sm disabled:opacity-60"
            >
              {status === 'loading' ? 'Joining…' : 'Join waitlist'}
              {status !== 'loading' && <ArrowIcon className="w-4 h-4" />}
            </motion.button>
          </form>
        )}

        {status === 'error' && (
          <p role="alert" className="mt-3 text-sm text-red-300">
            {error}
          </p>
        )}
      </motion.div>
    </section>
  );
}
