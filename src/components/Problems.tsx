"use client";

import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  EyeOff,
  RotateCcw,
  Clock,
  TrendingDown,
} from "lucide-react";

const problems = [
  {
    icon: FileSpreadsheet,
    title: "Manual Excel Tracking",
    description:
      "Hours spent every week updating spreadsheets with settlement data, fees, and order details.",
    stat: "10+ hrs/week",
    statLabel: "wasted on spreadsheets",
  },
  {
    icon: EyeOff,
    title: "No Profit Visibility",
    description:
      "After Amazon fees, shipping, returns, and ad spend — do you really know your true profit?",
    stat: "68%",
    statLabel: "of sellers don't know true margins",
  },
  {
    icon: RotateCcw,
    title: "Return Confusion",
    description:
      "Returns, refunds, and reimbursements create a tangled mess that's nearly impossible to reconcile.",
    stat: "15-25%",
    statLabel: "average return rates",
  },
  {
    icon: Clock,
    title: "Wasted Hours Reconciling",
    description:
      "Matching settlements to orders across reports and timelines drains your most valuable resource: time.",
    stat: "3-5 days",
    statLabel: "per settlement cycle",
  },
  {
    icon: TrendingDown,
    title: "Poor Decision-Making",
    description:
      "Without clear, real-time data, every pricing and inventory decision is a gamble.",
    stat: "23%",
    statLabel: "revenue lost to bad decisions",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Problems() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-red-500/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-400"
          >
            The Problem
          </motion.span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Amazon Selling Shouldn&apos;t{" "}
            <span className="relative">
              <span className="relative z-10 text-red-400">Be This Hard</span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-red-500 to-red-500/0"
              />
            </span>
          </h2>
          <p className="mt-5 text-lg text-muted leading-relaxed">
            Most sellers are flying blind — buried in spreadsheets, guessing at
            margins, and losing money they can&apos;t even see.
          </p>
        </motion.div>

        {/* Problem cards — top row of 3, bottom row of 2 centered */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-6"
        >
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              variants={item}
              className={`group relative rounded-2xl border border-white/[0.04] bg-gradient-to-b from-white/[0.03] to-transparent p-6 transition-all duration-300 hover:border-red-500/20 hover:shadow-[0_0_40px_rgba(239,68,68,0.06)] ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              }`}
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-b from-red-500/[0.08] to-transparent" />

              <div className="relative">
                {/* Icon + stat row */}
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-400 ring-1 ring-red-500/20 transition-all duration-300 group-hover:bg-red-500/15 group-hover:ring-red-500/30 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]">
                    <p.icon size={20} strokeWidth={1.8} />
                  </div>
                  <div className="text-right">
                    <span className="block text-xl font-bold text-red-400/90">
                      {p.stat}
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-muted/60">
                      {p.statLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-base font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-5 h-px w-full bg-gradient-to-r from-red-500/20 via-red-500/5 to-transparent" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom row centered for the last 2 cards */}
      </div>
    </section>
  );
}
