"use client";

import { motion } from "framer-motion";
import {
  RefreshCw,
  PieChart,
  RotateCcw,
  Layers,
  FileBarChart,
  LayoutDashboard,
  Database,
} from "lucide-react";

const features = [
  {
    icon: RefreshCw,
    title: "Order & Settlement Sync",
    description:
      "Automatically sync orders and settlement reports from Amazon Seller Central in real time.",
  },
  {
    icon: PieChart,
    title: "Profit & Fee Breakdown",
    description:
      "See exactly where your money goes — commissions, FBA fees, advertising, and more, line by line.",
  },
  {
    icon: RotateCcw,
    title: "Return & Refund Tracking",
    description:
      "Track every return, refund, and reimbursement with full visibility into their impact on your bottom line.",
  },
  {
    icon: Layers,
    title: "SKU-Level Profitability",
    description:
      "Drill down to individual SKU performance to identify winners, losers, and hidden profit drains.",
  },
  {
    icon: FileBarChart,
    title: "Automated Reports",
    description:
      "Generate daily, weekly, and monthly P&L reports automatically — no manual work required.",
  },
  {
    icon: LayoutDashboard,
    title: "Real-Time Dashboard",
    description:
      "A live, interactive dashboard that gives you a complete picture of your business at a glance.",
  },
  {
    icon: Database,
    title: "Data Reconciliation Engine",
    description:
      "Our engine matches settlements to orders with 99.9% accuracy, catching every discrepancy.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium text-primary-light">
            Features
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need to{" "}
            <span className="gradient-text">Master Your Margins</span>
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Powerful tools designed specifically for Amazon sellers who want
            control over their numbers.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              className="glass-card group rounded-xl p-6 transition-all hover:bg-white/[0.04] hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-light">
                <f.icon size={20} />
              </div>
              <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
