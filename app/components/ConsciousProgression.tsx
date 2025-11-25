"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";
import { consciousProgression } from "../content/xfi-data";

const avatarVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: index * 0.12, duration: 0.6, ease: "easeOut" }
  })
};

const milestoneVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: index * 0.1, duration: 0.6, ease: "easeOut" }
  })
};

export function ConsciousProgression() {
  return (
    <section className="mt-20 rounded-3xl border border-white/10 bg-white/[0.025] px-8 py-14">
      <SectionTitle
        eyebrow="Progresión Consciente"
        title="Ascenso de Avatares y Hitos"
        description="Trayectoria integral que eleva avatares desde la autoexploración guiada hasta la co-creación primordial, templando reputación, energía y propósito."
      />
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-6">
          {consciousProgression.avatarBands.map((band, index) => (
            <motion.article
              key={band.tier}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              variants={avatarVariants}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-500/10 via-transparent to-cosmic-500/10 p-6"
            >
              <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <h3 className="font-display text-2xl text-white">{band.tier}</h3>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">Sistema Avatar</p>
              </header>
              <p className="mt-4 text-sm leading-relaxed text-slate-200/75">{band.description}</p>
              <ul className="mt-4 flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-aurora-200">
                {band.keySystems.map((system) => (
                  <li
                    key={system}
                    className="rounded-full border border-aurora-300/40 px-3 py-1 text-[0.65rem] text-aurora-100/90"
                  >
                    {system}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-aurora-400 via-white/40 to-transparent" />
          <div className="flex flex-col gap-6 pl-10">
            {consciousProgression.milestones.map((milestone, index) => (
              <motion.div
                key={milestone.phase}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-120px" }}
                variants={milestoneVariants}
                className="relative rounded-2xl border border-white/10 bg-black/30 p-5"
              >
                <span className="absolute -left-9 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-aurora-400/50 bg-[#030014] font-display text-sm text-aurora-200 shadow-[0_0_16px_rgba(77,255,196,0.4)]">
                  {index + 1}
                </span>
                <h4 className="font-display text-lg text-white">{milestone.phase}</h4>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">{milestone.focus}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/75">{milestone.output}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
