"use client";

import { motion } from "framer-motion";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

const variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 }
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <motion.header
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-8"
    >
      <p className="font-display text-sm uppercase tracking-[0.3em] text-aurora-400">{eyebrow}</p>
      <motion.h2
        variants={variants}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mt-2 font-display text-3xl md:text-4xl"
      >
        {title}
      </motion.h2>
      {description ? (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200/80">{description}</p>
      ) : null}
    </motion.header>
  );
}
