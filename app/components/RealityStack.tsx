"use client";

import { motion } from "framer-motion";
import { nestedRealities } from "../content/xfi-data";
import { SectionTitle } from "./SectionTitle";

const listVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.1, duration: 0.6, ease: "easeOut" }
  })
};

export function RealityStack() {
  return (
    <section className="mt-16 rounded-3xl border border-white/10 bg-white/[0.035] px-8 py-14 backdrop-blur">
      <SectionTitle
        eyebrow="Arquitectura Central"
        title="Realidades Anidadas"
        description="Capas sincronizadas que guían la expansión de conciencia y definen las reglas físicas de cada dimensión habitada."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {nestedRealities.map((reality, index) => (
          <motion.article
            key={reality.tier}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={listVariants}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-6 transition-all duration-300 hover:border-aurora-400/40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cosmic-500/20 via-transparent to-aurora-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-60" />
            <div className="relative">
              <p className="font-display text-xl text-aurora-300">{reality.tier}</p>
              <p className="mt-1 text-sm uppercase tracking-[0.25em] text-slate-300/70">
                Niveles {reality.range}
              </p>
              <p className="mt-4 text-lg text-slate-100/90">{reality.focus}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200/70">{reality.summary}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
