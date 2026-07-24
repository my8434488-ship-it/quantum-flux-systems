import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    tagline: 'Get to know NOVA',
    features: ['1 companion profile', 'Standard response speed', 'Core memory (7 days)', 'Community support'],
    cta: 'Start free',
    highlighted: false,
  },
  {
    name: 'Aurora',
    price: '$19',
    period: '/mo',
    tagline: 'For daily companionship',
    features: [
      'Unlimited companion profiles',
      'Priority response speed',
      'Long-horizon memory',
      'Emotional bond calibration',
      'Adaptive communication tuning',
    ],
    cta: 'Get Aurora',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'For teams and integrations',
    features: [
      'Everything in Aurora',
      'Dedicated infrastructure',
      'Custom cognitive modules',
      'SLA & priority support',
    ],
    cta: 'Contact us',
    highlighted: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#0a0d12] overflow-hidden">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-7xl mx-auto text-center mb-16"
      >
        <h2 className="font-['Epilogue'] font-extrabold text-3xl md:text-5xl tracking-tight">
          Choose your plan
        </h2>
        <p className="mt-3 text-white/60 max-w-2xl mx-auto">
          Start free, then unlock deeper memory and a stronger bond with NOVA whenever you're ready.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan, i) => {
          const CheckIcon = Icons?.Check || Icons.HelpCircle;
          return (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-[32px] p-8 flex flex-col border ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-[#003e81] to-[#00203f] border-[#00f7ef]/40 shadow-[0_8px_32px_rgba(0,247,239,0.15)] md:-translate-y-4'
                  : 'bg-[#0d1117] border-white/10'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#00f7ef] text-[#05070a] text-xs font-bold px-4 py-1 font-['Epilogue']">
                  Most popular
                </span>
              )}

              <h3 className="font-['Epilogue'] font-bold text-2xl">{plan.name}</h3>
              <p className="text-white/60 text-sm mt-1">{plan.tagline}</p>

              <div className="flex items-end gap-1 mt-6">
                <span className="font-['Epilogue'] font-extrabold text-4xl md:text-5xl">{plan.price}</span>
                {plan.period && <span className="text-white/50 text-sm mb-1">{plan.period}</span>}
              </div>

              <ul className="mt-8 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                    <CheckIcon className="w-4 h-4 text-[#00f7ef] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href="#auth"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400 }}
                aria-label={`${plan.cta} - ${plan.name} plan`}
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 font-['Epilogue'] font-bold text-sm ${
                  plan.highlighted
                    ? 'bg-white text-[#05070a]'
                    : 'bg-white/10 text-white border border-white/20'
                }`}
              >
                {plan.cta}
              </motion.a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
