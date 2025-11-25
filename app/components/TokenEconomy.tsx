"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";
import { tokenomics } from "../content/xfi-data";

const tokenVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.15, duration: 0.6, ease: "easeOut" }
  })
};

export function TokenEconomy() {
  return (
    <section className="mt-20 rounded-3xl border border-white/10 bg-white/[0.02] px-8 py-14">
      <SectionTitle
        eyebrow="Tokenomía Esencial"
        title="Flujos Económicos Conscientes"
        description="Modelo circular que alinea gobernanza, energía y atención, garantizando que la creación de valor sostenga la expansión multiversal."
      />
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-4">
          {tokenomics.tokens.map((token, index) => (
            <motion.article
              key={token.symbol}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={tokenVariants}
              className="rounded-2xl border border-white/10 bg-gradient-to-r from-cosmic-500/15 via-transparent to-aurora-400/10 p-6"
            >
              <div className="flex items-center gap-4">
                <div className="font-display text-2xl text-aurora-200">{token.symbol}</div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{token.role}</p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-200/75">{token.dynamics}</p>
            </motion.article>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          {tokenomics.flow.map((item, index) => (
            <motion.div
              key={item.label}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={tokenVariants}
              className="rounded-2xl border border-aurora-400/30 bg-black/30 p-5"
            >
              <p className="font-display text-lg text-aurora-200">{item.label}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.spec}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200/75">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
