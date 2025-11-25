"use client";

import { motion } from "framer-motion";
import { executiveVision } from "../content/xfi-data";

const heroVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 }
};

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="absolute inset-0 bg-grid-glow opacity-30" aria-hidden />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cosmic-500/30 blur-3xl" />
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.15 }}
        className="relative z-10 flex flex-col gap-4 px-8 py-16 md:px-16 md:py-20"
      >
        <motion.p
          variants={heroVariants}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-display text-sm uppercase tracking-[0.5em] text-aurora-400"
        >
          Plan Maestro
        </motion.p>
        <motion.h1
          variants={heroVariants}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="font-display text-4xl leading-tight md:text-6xl"
        >
          {executiveVision.title}
        </motion.h1>
        <motion.p
          variants={heroVariants}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl text-lg text-slate-50/80 md:text-xl"
        >
          {executiveVision.headline}
        </motion.p>
        <motion.p
          variants={heroVariants}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="max-w-3xl text-base leading-relaxed text-slate-200/70"
        >
          {executiveVision.description}
        </motion.p>
      </motion.div>
    </section>
  );
}
