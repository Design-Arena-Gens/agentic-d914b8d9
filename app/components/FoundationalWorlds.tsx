"use client";

import { motion } from "framer-motion";
import { foundationalWorlds } from "../content/xfi-data";
import { SectionTitle } from "./SectionTitle";

const cardVariants = {
  initial: { opacity: 0, y: 40 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.12, duration: 0.6, ease: "easeOut" }
  })
};

export function FoundationalWorlds() {
  return (
    <section className="mt-20 rounded-3xl border border-white/10 bg-black/30 px-8 py-14">
      <SectionTitle
        eyebrow="Mundos Fundacionales"
        title="Trinomio de Entrada"
        description="Cada mundo es un nodo generador diseñado para calibrar la conciencia, cultivar economías simbióticas y habilitar la co-creación multiversal."
      />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {foundationalWorlds.map((world, index) => (
          <motion.article
            key={world.name}
            custom={index}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
            variants={cardVariants}
            className="group relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] via-transparent to-white/[0.02] p-6"
          >
            <div className="absolute inset-x-10 top-0 h-1 rounded-full bg-gradient-to-r from-aurora-400 via-cosmic-400 to-aurora-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative mt-3 flex min-h-[140px] flex-col gap-4">
              <p className="font-display text-2xl text-cosmic-200">{world.name}</p>
              <span className="text-xs uppercase tracking-[0.35em] text-slate-300/70">{world.type}</span>
              <p className="text-sm leading-relaxed text-slate-200/70">{world.proposition}</p>
            </div>
            <ul className="relative mt-auto flex flex-col gap-2 text-sm text-slate-200/80">
              {world.anchors.map((anchor) => (
                <li key={anchor} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-aurora-400 shadow-[0_0_8px_rgba(77,255,196,0.6)]" />
                  {anchor}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
