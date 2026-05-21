"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "98%", label: "Client Retention Rate" },
  { value: "24/7", label: "Managed Support Operations" },
  { value: "40%", label: "Reduction in Infrastructure Costs" },
  { value: "10+", label: "Industries Served" },
];

export function Metrics() {
  return (
    <section className="py-20 relative z-10 border-b border-brand-text/5 bg-brand-primary/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/10">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`text-center px-4 ${index === 0 ? "pl-0" : ""} ${
                index === metrics.length - 1 ? "pr-0 border-r-0" : ""
              }`}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold text-brand-text mb-4 tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm md:text-base text-brand-muted font-medium max-w-[200px] mx-auto">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
