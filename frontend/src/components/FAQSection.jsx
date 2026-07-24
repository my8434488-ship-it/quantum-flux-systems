import { motion } from 'framer-motion';
import { useState } from 'react';
import * as Icons from 'lucide-react';

const faqs = [
  {
    q: 'What is AuroraSync AI?',
    a: 'AuroraSync AI is your personal companion, NOVA — an AI that mirrors your reasoning, adapts its communication style to your mood, and maintains long-term memory of your conversations.',
  },
  {
    q: 'Is my data private and secure?',
    a: 'Yes. All conversations and memory data are encrypted, and you stay in full control of what NOVA remembers. You can review or clear your data at any time.',
  },
  {
    q: 'Do I need any technical knowledge to use it?',
    a: 'Not at all. AuroraSync is designed to feel like talking to a thoughtful companion — just sign up and start chatting, no setup required.',
  },
  {
    q: 'Can I switch between plans later?',
    a: 'Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your account settings, with changes applied immediately.',
  },
  {
    q: 'How does NOVA adapt to me over time?',
    a: 'NOVA continuously learns from your interactions — tone, preferences, and context — refining its responses so conversations feel more natural the longer you use it.',
  },
];

function FAQItem({ item, isOpen, onToggle }) {
  const ChevronIcon = Icons?.ChevronDown || Icons.HelpCircle;
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-['Epilogue'] font-semibold text-lg md:text-xl text-white">{item.q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 w-8 h-8 rounded-full bg-[#00f7ef]/10 flex items-center justify-center"
        >
          <ChevronIcon className="w-4 h-4 text-[#00f7ef]" />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <p className="text-white/60 leading-relaxed pb-6 pr-10 text-sm md:text-base">{item.a}</p>
      </motion.div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-[#05070a]" aria-label="Frequently asked questions">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-3xl mx-auto mb-12 text-center"
      >
        <h2 className="font-['Epilogue'] font-extrabold text-3xl md:text-5xl tracking-tight">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-white/60">
          Everything you need to know before getting started with NOVA.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        className="max-w-3xl mx-auto rounded-[32px] bg-[#0d1117] border border-white/10 px-6 md:px-10"
      >
        {faqs.map((item, i) => (
          <FAQItem
            key={item.q}
            item={item}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </motion.div>
    </section>
  );
}
