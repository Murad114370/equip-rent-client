"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

const SectionHeading = ({ eyebrow, title, description }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    className="mx-auto max-w-2xl space-y-3 text-center"
  >
    {eyebrow && (
      <span className="inline-flex rounded-full border border-green-600/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-teal-900 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
        {eyebrow}
      </span>
    )}
    <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
      {title}
    </h2>
    {description && (
      <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;