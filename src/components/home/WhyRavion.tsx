"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    title: "Engineering-First Approach",
    description: "We focus on measurable business outcomes — not generic consulting decks.",
  },
  {
    title: "Enterprise Grade Delivery",
    description: "Scalable architecture, governance, security, and operational excellence built into every engagement.",
  },
  {
    title: "Faster Time to Value",
    description: "Accelerate modernization initiatives using agile execution frameworks and automation.",
  },
  {
    title: "Strategic Technology Partnerships",
    description: "Strong ecosystem alignment across cloud, infrastructure, AI, and security providers.",
  },
];

export function WhyRavion() {
  return (
    <section className="py-24 relative z-10 bg-brand-primary border-y border-brand-text/5 overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-brand-accent-blue/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-medium text-brand-accent-blue tracking-wider uppercase mb-3">
              Why Ravion
            </h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-text mb-6 leading-tight">
              Where Modern Infrastructure Meets Business Innovation
            </h3>
            <p className="text-lg text-brand-muted mb-8">
              Partner with an engineering-led consultancy that understands the nuances of enterprise complexity and the urgency of digital transformation.
            </p>

            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="w-6 h-6 text-brand-accent-cyan" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-brand-text mb-1">{reason.title}</h4>
                    <p className="text-brand-muted text-sm md:text-base">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative h-[600px] rounded-3xl overflow-hidden glass border-brand-text/10 group"
          >
            <img 
              src="/architecture_realistic_1779130260935.png" 
              alt="Enterprise IT Architecture Visualization" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-[2000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 via-transparent to-brand-primary/20"></div>
            
            {/* Overlay features */}
            <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl border-brand-text/10 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-brand-accent-cyan animate-pulse"></div>
                <span className="text-xs font-bold text-brand-text uppercase tracking-widest">Architecture Status</span>
              </div>
              <p className="text-brand-muted text-sm italic">"A cohesive ecosystem designed for resilience, scalability, and intelligence."</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
