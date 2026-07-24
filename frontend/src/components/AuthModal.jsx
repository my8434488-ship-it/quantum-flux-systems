import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff, Check, ArrowRight } from 'lucide-react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  // Open trigger: window.dispatchEvent(new CustomEvent('open:AuthModal', { detail: { mode: 'signup' } }))
  useEffect(() => {
    const handler = (e) => {
      const detail = e?.detail ?? {};
      if (detail.mode === 'signup' || detail.mode === 'login') setMode(detail.mode);
      setSubmitted(false);
      setErrors({});
      setShowPassword(false);
      setOpen(true);
    };
    window.addEventListener('open:AuthModal', handler);
    return () => window.removeEventListener('open:AuthModal', handler);
  }, []);

  // Escape to close + lock body scroll while open
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const setField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const switchMode = (next) => {
    if (next === mode) return;
    setMode(next);
    setErrors({});
    setSubmitted(false);
    setShowPassword(false);
  };

  const validate = () => {
    const errs = {};
    if (mode === 'signup' && !form.name.trim()) errs.name = 'Please tell us your name';
    if (!EMAIL_RE.test(form.email.trim())) errs.email = 'Enter a valid email address';
    if (form.password.length < 8) errs.password = 'Must be at least 8 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Frontend-only demo flow: validate, then show a local success state. No network call.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-white/5 py-3 pl-11 pr-11 text-sm text-white placeholder-white/35 outline-none transition-all duration-300 font-['Inter'] ${
      hasError
        ? 'border-red-400/60 focus:border-red-400'
        : 'border-white/10 hover:border-white/20 focus:border-[#00f7ef]/70 focus:bg-white/[0.07]'
    }`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="auth-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          {/* ambient glows */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#003e81]/40 blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/3 h-56 w-56 rounded-full bg-[#00f7ef]/10 blur-[100px]" />
          </div>

          <motion.div
            key="auth-panel"
            role="dialog"
            aria-modal="true"
            aria-label={mode === 'login' ? 'Log in' : 'Sign up'}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-[#0a101d]/85 shadow-[0_8px_24px_rgba(0,0,0,0.2),0_0_60px_rgba(0,62,129,0.25)] backdrop-blur-xl"
          >
            {/* top accent hairline */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00f7ef]/60 to-transparent" />

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dialog"
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-all duration-300 hover:border-white/25 hover:text-white active:scale-95"
            >
              <X size={16} />
            </button>

            <div className="px-8 pb-8 pt-9 sm:px-10">
              <p className="font-['Inter'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00f7ef]">
                AuroraSync AI
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="pt-6 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.05 }}
                      className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#00f7ef]/40 bg-[#00f7ef]/10 shadow-[0_0_40px_rgba(0,247,239,0.25)]"
                    >
                      <Check size={28} className="text-[#00f7ef]" />
                    </motion.div>
                    <h2 className="pt-6 font-['Epilogue'] text-2xl font-extrabold text-white">
                      {mode === 'login' ? 'Welcome back' : `Hello, ${form.name.trim().split(' ')[0] || 'explorer'}`}
                    </h2>
                    <p className="mx-auto max-w-xs pt-3 font-['Inter'] text-sm leading-relaxed text-white/60">
                      {mode === 'login'
                        ? 'Demo sign-in validated. NOVA will remember you once AuroraSync connects to its cloud.'
                        : 'Your demo profile is validated. NOVA is almost ready to meet you — full accounts arrive with the cloud launch.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003e81] px-8 py-3 font-['Inter'] text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,247,239,0.3)] hover:brightness-110 active:scale-95"
                    >
                      Continue exploring
                      <ArrowRight size={16} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`form-${mode}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="pt-3 font-['Epilogue'] text-[28px] font-extrabold leading-tight text-white">
                      {mode === 'login' ? 'Welcome back' : 'Meet NOVA'}
                    </h2>
                    <p className="pt-2 font-['Inter'] text-sm leading-relaxed text-white/55">
                      {mode === 'login'
                        ? 'Log in to continue your conversation with your AI companion.'
                        : 'Create your account and begin bonding with your AI companion.'}
                    </p>

                    {/* mode toggle */}
                    <div className="mt-6 grid grid-cols-2 rounded-full border border-white/10 bg-white/5 p-1">
                      {['login', 'signup'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => switchMode(m)}
                          className={`relative rounded-full py-2 font-['Inter'] text-sm font-semibold transition-colors duration-300 ${
                            mode === m ? 'text-white' : 'text-white/50 hover:text-white/80'
                          }`}
                        >
                          {mode === m && (
                            <motion.span
                              layoutId="auth-mode-pill"
                              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#003e81] shadow-[0_0_20px_rgba(0,62,129,0.5)]"
                            />
                          )}
                          <span className="relative z-10">{m === 'login' ? 'Log in' : 'Sign up'}</span>
                        </button>
                      ))}
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <AnimatePresence initial={false}>
                        {mode === 'signup' && (
                          <motion.div
                            key="name-field"
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="relative">
                              <User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                              <input
                                type="text"
                                value={form.name}
                                onChange={setField('name')}
                                placeholder="Full name"
                                autoComplete="name"
                                className={inputClass(errors.name)}
                              />
                            </div>
                            {errors.name && (
                              <p className="pt-1.5 pl-1 font-['Inter'] text-xs text-red-400">{errors.name}</p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div>
                        <div className="relative">
                          <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                          <input
                            type="email"
                            value={form.email}
                            onChange={setField('email')}
                            placeholder="Email address"
                            autoComplete="email"
                            className={inputClass(errors.email)}
                          />
                        </div>
                        {errors.email && (
                          <p className="pt-1.5 pl-1 font-['Inter'] text-xs text-red-400">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <div className="relative">
                          <Lock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={form.password}
                            onChange={setField('password')}
                            placeholder={mode === 'signup' ? 'Create password (8+ chars)' : 'Password'}
                            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                            className={inputClass(errors.password)}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((s) => !s)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/40 transition-colors duration-200 hover:text-white"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                        {errors.password && (
                          <p className="pt-1.5 pl-1 font-['Inter'] text-xs text-red-400">{errors.password}</p>
                        )}
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003e81] px-8 py-3 font-['Inter'] text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,247,239,0.3)] hover:brightness-110 active:scale-95"
                      >
                        {mode === 'login' ? 'Log in' : 'Create account'}
                        <ArrowRight size={16} />
                      </motion.button>
                    </form>

                    <p className="pt-5 text-center font-['Inter'] text-xs text-white/45">
                      {mode === 'login' ? (
                        <>
                          New to AuroraSync?{' '}
                          <button
                            type="button"
                            onClick={() => switchMode('signup')}
                            className="font-semibold text-[#00f7ef] transition-colors duration-200 hover:text-white"
                          >
                            Create an account
                          </button>
                        </>
                      ) : (
                        <>
                          Already have an account?{' '}
                          <button
                            type="button"
                            onClick={() => switchMode('login')}
                            className="font-semibold text-[#00f7ef] transition-colors duration-200 hover:text-white"
                          >
                            Log in
                          </button>
                        </>
                      )}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
