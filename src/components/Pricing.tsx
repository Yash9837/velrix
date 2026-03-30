"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹2,999",
    period: "/month",
    description: "For small sellers getting control of their numbers.",
    target: "Up to 1,000 orders/month",
    features: [
      "Order & settlement sync",
      "Basic profit dashboard",
      "Fee & return tracking",
      "Replace Excel with real visibility",
      "Email support",
    ],
    highlighted: false,
    cta: "Start Free Trial",
  },
  {
    name: "Growth",
    price: "₹4,999",
    period: "/month",
    description: "Your main revenue plan — know exactly where profit is made or lost.",
    target: "1,000–5,000 orders/month",
    features: [
      "Everything in Starter",
      "SKU-level profitability",
      "Settlement reconciliation",
      "Return & refund impact analysis",
      "Advanced analytics dashboard",
      "Inventory sync & velocity insights",
      "Ads expenditure tracking",
    ],
    highlighted: true,
    cta: "Start Free Trial",
    badge: "Recommended",
  },
  {
    name: "Scale",
    price: "₹9,999",
    period: "/month",
    description: "For high-volume brands with dedicated operations teams.",
    target: "5,000+ orders/month",
    features: [
      "Everything in Growth",
      "Multi-user access",
      "Advanced reports & exports",
      "Faster data sync",
      "Print shipping labels from Velrix",
      "Perform Amazon actions in-app",
      "Priority support",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium text-primary-light">
            Pricing
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, Transparent{" "}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Plans built for Indian Amazon sellers. Start free, upgrade when
            you&apos;re ready.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "gradient-border glass-card glow scale-[1.02]"
                  : "glass-card"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
                  {plan.badge}
                </span>
              )}

              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-sm text-muted">{plan.period}</span>
              </div>

              {plan.target && (
                <p className="mt-2 text-xs font-medium text-primary-light">
                  {plan.target}
                </p>
              )}

              <a
                href="#cta"
                className={`mt-8 block w-full rounded-lg py-3 text-center text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20"
                    : "border border-border text-foreground hover:bg-surface-light"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="mt-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <Check size={14} className="shrink-0 text-green-400" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
