"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Megaphone,
  Calculator,
  Package,
  CreditCard,
  BarChart3,
} from "lucide-react";

const integrations = [
  {
    icon: ShoppingCart,
    name: "Amazon Seller Central",
    description: "Orders, settlements, fees, and FBA data",
  },
  {
    icon: Megaphone,
    name: "Amazon Advertising",
    description: "Sponsored Products, Brands & Display campaigns",
  },
  {
    icon: Calculator,
    name: "QuickBooks",
    description: "Auto-sync profit data to your accounting software",
  },
  {
    icon: CreditCard,
    name: "Stripe & PayPal",
    description: "Track D2C revenue alongside Amazon earnings",
  },
  {
    icon: Package,
    name: "Inventory Systems",
    description: "Real-time stock levels and COGS tracking",
  },
  {
    icon: BarChart3,
    name: "Google Sheets",
    description: "Export any data set for custom analysis",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function Integrations() {
  return (
    <section id="integrations" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium text-primary-light">
            Integrations
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Connects With Your{" "}
            <span className="gradient-text">Existing Stack</span>
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Velrix plugs directly into the tools you already use — no data
            migration needed.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {integrations.map((intg) => (
            <motion.div
              key={intg.name}
              variants={item}
              className="glass-card flex items-start gap-4 rounded-xl p-5 transition-colors hover:bg-white/[0.04]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-light">
                <intg.icon size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{intg.name}</h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  {intg.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
