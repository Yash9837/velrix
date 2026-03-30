"use client";

import { motion } from "framer-motion";

const tabs = [
  "Profit Dashboard",
  "Settlement Reconciliation",
  "Order Analytics",
  "Fee Breakdown",
  "Inventory Insights",
];

export default function DashboardPreview() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-accent/8 rounded-full blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-medium text-primary-light">
            Product Preview
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A Dashboard That{" "}
            <span className="gradient-text">Actually Works</span>
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Every metric, report, and insight you need — designed to be
            beautiful and effortless to use.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-14 mx-auto max-w-5xl"
        >
          <div className="glow rounded-2xl">
            <div className="glass-card rounded-2xl p-1.5">
              <div className="rounded-xl bg-surface overflow-hidden">
                {/* Tab bar */}
                <div className="flex items-center gap-1 border-b border-border px-4 pt-3 overflow-x-auto">
                  {tabs.map((tab, i) => (
                    <button
                      key={tab}
                      className={`whitespace-nowrap rounded-t-lg px-4 py-2 text-xs font-medium transition-colors ${
                        i === 0
                          ? "bg-surface-light text-foreground border-b-2 border-primary"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Dashboard content */}
                <div className="p-6 space-y-5">
                  {/* Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {[
                      { label: "Total Revenue", value: "$248,920", color: "text-foreground" },
                      { label: "Amazon Fees", value: "-$42,130", color: "text-red-400" },
                      { label: "COGS", value: "-$98,250", color: "text-red-400" },
                      { label: "Ad Spend", value: "-$18,500", color: "text-orange-400" },
                      { label: "Net Profit", value: "$90,040", color: "text-green-400" },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg bg-surface-light border border-border p-3"
                      >
                        <p className="text-[10px] text-muted">{m.label}</p>
                        <p className={`mt-1 text-base font-bold ${m.color}`}>
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Chart + Table side by side */}
                  <div className="grid md:grid-cols-[1.5fr_1fr] gap-4">
                    {/* Profit trend chart */}
                    <div className="rounded-lg bg-surface-light border border-border p-4">
                      <p className="text-xs font-medium mb-4">
                        Profit Trend — Last 30 Days
                      </p>
                      <div className="flex items-end gap-[3px] h-36">
                        {[30, 45, 35, 55, 50, 65, 40, 70, 60, 75, 55, 80, 65, 85, 70, 60, 75, 90, 72, 88, 78, 92, 85, 70, 82, 95, 88, 92, 85, 98].map(
                          (h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-t transition-all"
                              style={{
                                height: `${h}%`,
                                background: `linear-gradient(to top, rgba(99,102,241,0.3), rgba(99,102,241,0.7))`,
                              }}
                            />
                          )
                        )}
                      </div>
                    </div>

                    {/* Top SKUs table */}
                    <div className="rounded-lg bg-surface-light border border-border p-4">
                      <p className="text-xs font-medium mb-3">
                        Top SKUs by Profit
                      </p>
                      <div className="space-y-2">
                        {[
                          { sku: "VLX-PRO-001", profit: "$4,820", margin: "32%" },
                          { sku: "VLX-STD-045", profit: "$3,210", margin: "28%" },
                          { sku: "VLX-LTE-012", profit: "$2,890", margin: "25%" },
                          { sku: "VLX-MAX-008", profit: "$2,450", margin: "22%" },
                          { sku: "VLX-BSC-033", profit: "$1,980", margin: "19%" },
                        ].map((row) => (
                          <div
                            key={row.sku}
                            className="flex items-center justify-between text-[11px] py-1.5 border-b border-border last:border-0"
                          >
                            <span className="font-mono text-muted">
                              {row.sku}
                            </span>
                            <span className="text-green-400 font-medium">
                              {row.profit}
                            </span>
                            <span className="text-muted">{row.margin}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
