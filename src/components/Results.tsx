"use client";

import { motion } from "framer-motion";
import { Clock, Search, Brain, Rocket } from "lucide-react";

const outcomes = [
  {
    icon: Clock,
    metric: "10+ hrs",
    label: "Saved Per Week",
    description: "Eliminate manual data entry and spreadsheet reconciliation.",
  },
  {
    icon: Search,
    metric: "99.9%",
    label: "Reconciliation Accuracy",
    description: "Catch every fee discrepancy and missing reimbursement.",
  },
  {
    icon: Brain,
    metric: "3x",
    label: "Faster Decisions",
    description: "Real-time data means you act on facts, not guesses.",
  },
  {
    icon: Rocket,
    metric: "25%",
    label: "Avg. Profit Improvement",
    description: "Sellers uncover hidden margin leaks within the first month.",
  },
];

export default function Results() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium text-primary-light">
            Results
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Real Impact,{" "}
            <span className="gradient-text">Measurable Results</span>
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Sellers using Velrix see transformational improvements across their
            operations.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((o, i) => (
            <motion.div
              key={o.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-light">
                <o.icon size={22} />
              </div>
              <p className="mt-5 text-3xl font-bold gradient-text">
                {o.metric}
              </p>
              <p className="mt-1 text-sm font-semibold">{o.label}</p>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                {o.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
