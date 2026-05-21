"use client";

import { motion } from "framer-motion";
import { Factory, ShoppingCart, HeartPulse, Landmark, Truck, Briefcase } from "lucide-react";

const industries = [
  { name: "Manufacturing", icon: <Factory className="w-6 h-6" /> },
  { name: "Retail & Distribution", icon: <ShoppingCart className="w-6 h-6" /> },
  { name: "Healthcare", icon: <HeartPulse className="w-6 h-6" /> },
  { name: "Financial Services", icon: <Landmark className="w-6 h-6" /> },
  { name: "Logistics & Supply Chain", icon: <Truck className="w-6 h-6" /> },
  { name: "Professional Services", icon: <Briefcase className="w-6 h-6" /> },
];

export function Industries() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-sm font-medium text-brand-accent-cyan tracking-wider uppercase mb-3">
            Industries We Empower
          </h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-text mb-6">
            Tailored Solutions for Complex Verticals
          </h3>
          <p className="text-brand-muted text-lg">
            We deliver domain-specific technology solutions that address the unique regulatory, operational, and competitive challenges of your industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-brand-secondary/50 flex items-center justify-center mb-4 text-brand-muted group-hover:text-brand-text group-hover:bg-brand-accent-blue/20 group-hover:shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-all">
                {industry.icon}
              </div>
              <h4 className="text-sm font-bold text-brand-text leading-tight">{industry.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
