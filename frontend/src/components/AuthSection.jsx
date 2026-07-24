import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Check, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import bgImg from '../assets/glowing_neural_network.jpg';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const POINTS = [
  'Cognitive mirroring that learns how you reason',
  'Emotional bonding that remembers what matters',
  'Adaptive communication tuned to your voice',
];

const spring = { type: 'spring', stiffness: 320, damping: 30 };

export default function AuthSection() {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key) => (e) => {
    const val = e?.target?.value ?? '';
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setDone(false);
  };

  const validate = () => {
    const er = {};
    if (mode === 'signup' && (values.name ?? '').trim().length < 2) er.name = 'Enter your name';
    if (!emailOk(values.email ?? '')) er.email = 'Enter a valid email address';
    if (mode === 'signup' ? (values.password ?? '').length < 8 : (values.password ?? '').length === 0)
      er.password = mode === 'signup' ? 'Minimum 8 characters' : 'Enter your password';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  // Frontend-only demo: validate locally, then show an inline success state.
  // No network call, no token, nothing persisted — wired to the real API later.
  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setDone(true);
  };

  const reset = () => {
    setDone(false);
    setValues({ name: '', email: '', password: '' });
    setErrors({});
  };

  const firstName =
    (values.name ?? '').trim().split(' ')[0] || (values.email ?? '').split('@')[0] || 'there';

  const inputCls = (hasError) =>
    `w-full rounded-xl border bg-white/5 py-3 pl-11 pr-4 font-['Inter'] text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/25 focus:border-[#00f7ef]/60 focus:bg-white/[0.07] ${
      hasError ? 'border-red-400/60' : 'border-white/10'
    }`;

  return (
    <motion.section
      id="auth"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden bg-[#0A0E16] py-24 sm:py-32"
    >
      {/* Backdrop */}
      <div className="absolute inset-0" aria-hidden="true">
        <img src={bgImg} alt="" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E16] via-[#0A0E16]/75 to-[#0A0E16]" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#003e81]/40 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#00f7ef]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        {/* Copy column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block rounded-full border border-[#00f7ef]/30 bg-[#00f7ef]/10 px-4 py-1.5 font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00f7ef]">
            Early access — AuroraSync AI
          </span>
          <h2 className="mt-6 font-['Epilogue'] text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl">
            Your companion is <span className="text-[#00f7ef]">already listening.</span>
          </h2>
          <p className="mt-5 max-w-md font-['Inter'] text-base leading-relaxed text-white/60">
            Sign in to pick up the conversation with NOVA — or create a demo profile and watch it
            adapt to the way you think, feel, and speak.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.1 }}
                className="flex items-start gap-3 font-['Inter'] text-sm text-white/70"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#00f7ef]/40 bg-[#00f7ef]/10">
                  <Check className="h-3 w-3 text-[#00f7ef]" />
                </span>
                {p}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Auth card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          className="rounded-[32px] border border-white/10 bg-white/[0.05] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(0,247,239,0.12)] sm:p-10"
        >
          {/* Mode toggle */}
          <div className="relative grid grid-cols-2 rounded-full border border-white/10 bg-white/5 p-1">
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`relative rounded-full px-4 py-2.5 font-['Inter'] text-sm font-semibold transition-colors duration-300 ${
                  mode === m ? 'text-[#04222b]' : 'text-white/55 hover:text-white/85'
                }`}
              >
                {mode === m && (
                  <motion.span
                    layoutId="auth-mode-pill"
                    transition={spring}
                    className="absolute inset-0 rounded-full bg-[#00f7ef]"
                  />
                )}
                <span className="relative z-10">{m === 'login' ? 'Log in' : 'Sign up'}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="auth-success"
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={spring}
                className="flex flex-col items-center py-10 text-center"
              >
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ ...spring, delay: 0.1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-[#00f7ef]/40 bg-[#00f7ef]/10 shadow-[0_0_30px_rgba(0,247,239,0.25)]"
                >
                  <Check className="h-7 w-7 text-[#00f7ef]" />
                </motion.span>
                <h3 className="mt-6 font-['Epilogue'] text-2xl font-bold text-white">
                  {mode === 'signup' ? `Welcome, ${firstName}` : 'Welcome back'}
                </h3>
                <p className="mt-2 max-w-xs font-['Inter'] text-sm leading-relaxed text-white/55">
                  {mode === 'signup'
                    ? 'Your demo profile is ready. NOVA would start learning from your very first conversation.'
                    : 'You are signed in to the NOVA demo. Your companion session would resume right where you left off.'}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-8 rounded-full border border-white/15 px-6 py-2.5 font-['Inter'] text-sm font-semibold text-[#00f7ef] transition-all duration-300 hover:border-[#00f7ef]/40 hover:bg-[#00f7ef]/10 active:scale-95"
                >
                  Use a different account
                </button>
              </motion.div>
            ) : (
              <motion.form
                key={`auth-form-${mode}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={submit}
                noValidate
                className="mt-8 space-y-5"
              >
                <div>
                  <h3 className="font-['Epilogue'] text-2xl font-bold text-white">
                    {mode === 'login' ? 'Welcome back' : 'Create your profile'}
                  </h3>
                  <p className="mt-1 font-['Inter'] text-sm text-white/50">
                    {mode === 'login'
                      ? 'NOVA kept your last session warm.'
                      : 'Takes ten seconds — NOVA does the rest.'}
                  </p>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="mb-1.5 block font-['Inter'] text-xs font-semibold uppercase tracking-[0.08em] text-white/50"
                    >
                      Full name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={set('name')}
                        placeholder="Ava Chen"
                        className={inputCls(errors.name)}
                      />
                    </div>
                    {errors.name && <p className="mt-1.5 font-['Inter'] text-xs text-red-300">{errors.name}</p>}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="mb-1.5 block font-['Inter'] text-xs font-semibold uppercase tracking-[0.08em] text-white/50"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                    <input
                      id="auth-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      className={inputCls(errors.email)}
                    />
                  </div>
                  {errors.email && <p className="mt-1.5 font-['Inter'] text-xs text-red-300">{errors.email}</p>}
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="mb-1.5 block font-['Inter'] text-xs font-semibold uppercase tracking-[0.08em] text-white/50"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                    <input
                      id="auth-password"
                      type={showPw ? 'text' : 'password'}
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      value={values.password}
                      onChange={set('password')}
                      placeholder={mode === 'signup' ? '8+ characters' : 'Your password'}
                      className={`${inputCls(errors.password)} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      aria-label={showPw ? 'Hide password' : 'Show password'}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 transition-colors duration-200 hover:text-white/70"
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 font-['Inter'] text-xs text-red-300">{errors.password}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={spring}
                  className="group flex w-full items-center justify-center gap-2 rounded-[32px] bg-[#00f7ef] px-8 py-3.5 font-['Inter'] text-sm font-semibold text-[#04222b] transition-all duration-300 hover:shadow-[0_0_36px_rgba(0,247,239,0.4)]"
                >
                  {mode === 'login' ? 'Log in' : 'Create account'}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>

                <p className="flex items-center justify-center gap-1.5 pt-1 text-center font-['Inter'] text-[11px] font-medium uppercase tracking-[0.08em] text-white/35">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Demo mode — nothing leaves your browser
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
