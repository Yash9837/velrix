"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary-light">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Now in Beta — Start Free
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Stop Guessing Your{" "}
            <span className="gradient-text">Amazon Profits</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg text-muted md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Automate settlement reconciliation, track every fee, and get
            real-time profitability insights — all in one powerful dashboard
            built for Amazon sellers.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <a
              href="#cta"
              className="group flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
            >
              Start Free Trial
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#how-it-works"
              className="flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-light"
            >
              <Play size={14} />
              Book Demo
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 text-xs text-muted"
          >
            Trusted by 500+ Amazon sellers across the US, UK & India
          </motion.p>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mt-16 mx-auto max-w-5xl"
        >
          <div className="glow rounded-2xl">
            <div className="glass-card rounded-2xl p-1.5">
              <div className="rounded-xl bg-surface overflow-hidden">
                {/* Mock browser bar */}
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                    <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <div className="mx-auto rounded-md bg-surface-light px-16 py-1 text-[10px] text-muted">
                    app.velrix.io/dashboard
                  </div>
                </div>

                {/* Mock dashboard content */}
                <div className="p-6 space-y-4">
                  {/* Top stats row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: "Revenue", value: "$124,580", change: "+12.5%" },
                      { label: "Net Profit", value: "$31,245", change: "+8.2%" },
                      { label: "Orders", value: "2,847", change: "+15.1%" },
                      { label: "Margin", value: "25.1%", change: "+2.3%" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg bg-surface-light p-4 border border-border"
                      >
                        <p className="text-[11px] text-muted">{stat.label}</p>
                        <p className="mt-1 text-lg font-bold">{stat.value}</p>
                        <p className="mt-0.5 text-[11px] text-green-400">
                          {stat.change}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Chart placeholder */}
                  <div className="rounded-lg bg-surface-light border border-border p-4 h-48 flex items-end gap-1">
                    {[40, 55, 35, 65, 50, 70, 45, 80, 60, 75, 55, 85, 70, 90, 65, 78, 88, 72, 92, 68, 82, 95, 76, 88].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary/80 transition-all"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gradient fade at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
