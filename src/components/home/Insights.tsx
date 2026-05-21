"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";

const insights = [
  {
    title: "The Future of AI-Driven Enterprise Operations",
    description: "How businesses are operationalizing AI securely and at scale.",
    date: "Oct 24, 2026",
    category: "AI & Automation",
    image: "/insight_ai_enterprise_1779130376860.png",
  },
  {
    title: "Building Resilient Hybrid Cloud Infrastructure",
    description: "Strategies for performance, governance, and scalability.",
    date: "Sep 12, 2026",
    category: "Cloud",
    image: "/insight_cloud_infra_1779130391254.png",
  },
  {
    title: "Modern Cybersecurity in the AI Era",
    description: "Best practices for securing distributed enterprises.",
    date: "Aug 05, 2026",
    category: "Security",
    image: "/insight_cybersecurity_1779130407953.png",
  },
];

export function Insights() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="text-sm font-medium text-brand-accent-blue tracking-wider uppercase mb-3">
            Insights & Resources
          </h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-text mb-6">
            Latest Thinking from Our Experts
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="w-full h-48 md:h-64 rounded-2xl bg-brand-secondary/30 mb-6 overflow-hidden relative border border-brand-text/5">
                <img 
                  src={insight.image} 
                  alt={insight.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/80 via-transparent to-transparent opacity-60"></div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-bg/80 backdrop-blur-md text-brand-text uppercase tracking-wider border border-brand-text/10">
                    {insight.category}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-brand-muted mb-3 font-mono">
                <Calendar className="w-3 h-3" />
                {insight.date}
              </div>
              
              <h4 className="text-xl font-bold text-brand-text mb-3 group-hover:text-brand-accent-blue transition-colors leading-tight">
                {insight.title}
              </h4>
              <p className="text-brand-muted mb-4 line-clamp-2">
                {insight.description}
              </p>
              
              <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-text group-hover:text-brand-accent-cyan transition-colors">
                Read Article <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </span>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <Button variant="outline" className="glass-hover">
            Read All Insights
          </Button>
        </div>
      </div>
    </section>
  );
}
