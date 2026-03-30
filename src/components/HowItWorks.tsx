"use client";

import { motion } from "framer-motion";
import { Link, Cpu, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: Link,
    step: "01",
    title: "Connect Your Amazon Account",
    description:
      "Securely link your Amazon Seller Central account in under 2 minutes. We never access your credentials directly.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "We Sync & Process Your Data",
    description:
      "Our engine automatically pulls orders, settlements, fees, and returns — reconciling everything in real time.",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "Get Instant Profit Insights",
    description:
      "Open your dashboard and see exactly where you stand — revenue, costs, margins, and actionable insights.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium text-primary-light">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Up and Running in <span className="gradient-text">3 Steps</span>
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            No complex setup. No engineering team needed. Just connect and go.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative text-center"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="absolute top-12 left-1/2 hidden w-full border-t border-dashed border-border md:block" />
              )}

              <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                <div className="absolute inset-0 rounded-2xl bg-primary/5" />
                <div className="relative flex flex-col items-center">
                  <s.icon size={28} className="text-primary-light" />
                </div>
              </div>
              <p className="mt-4 text-xs font-bold text-primary-light tracking-widest">
                STEP {s.step}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed max-w-xs mx-auto">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
