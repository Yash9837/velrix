"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const before = [
  "Manual spreadsheets",
  "Disconnected data sources",
  "Profit uncertainty",
  "Delayed reporting",
];

const after = [
  "Automated reconciliation",
  "Unified dashboard",
  "Real-time profit clarity",
  "Instant insights",
];

export default function Solution() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium text-primary-light">
            The Solution
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            From Chaos to{" "}
            <span className="gradient-text">Complete Clarity</span>
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Velrix replaces your scattered workflows with a single source of
            truth — automated, accurate, and always up to date.
          </p>
        </motion.div>

        {/* Before / After comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 grid gap-6 md:grid-cols-[1fr_auto_1fr] items-center"
        >
          {/* Before */}
          <div className="glass-card rounded-xl p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              Before Velrix
            </p>
            <ul className="mt-6 space-y-4">
              {before.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-3 text-sm text-muted"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400 text-xs">
                    ✕
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ArrowRight size={20} />
            </div>
          </div>

          {/* After */}
          <div className="gradient-border glass-card rounded-xl p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
              After Velrix
            </p>
            <ul className="mt-6 space-y-4">
              {after.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-400 text-xs">
                    ✓
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
