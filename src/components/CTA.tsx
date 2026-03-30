"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-surface to-accent/10" />
          <div className="absolute inset-0 grid-bg opacity-50" />

          <div className="relative px-8 py-20 text-center md:px-16 md:py-28">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Stop Guessing Your Amazon Profits.
              <br />
              <span className="gradient-text">Start Seeing the Truth.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-muted leading-relaxed">
              Join hundreds of Amazon sellers who switched from spreadsheets to
              Velrix — and finally understand exactly where their money goes.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#"
                className="group flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl"
              >
                Get Started — It's Free
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#"
                className="rounded-xl border border-border px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-surface-light"
              >
                Book a Demo
              </a>
            </div>

            <p className="mt-6 text-xs text-muted">
              No credit card required. 14-day free trial on all plans.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
