"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const caseStudies = [
  {
    title: "Modernizing Multi-Location Infrastructure",
    description: "Reduced infrastructure overhead and improved operational visibility through centralized cloud management.",
    metric: "40% Cost Reduction",
    category: "Cloud Migration",
    image: "/case_study_cloud_1779130312337.png",
  },
  {
    title: "AI-Powered Analytics Transformation",
    description: "Enabled real-time business intelligence dashboards for executive decision-making.",
    metric: "10x Faster Reporting",
    category: "Data & AI",
    image: "/case_study_ai_1779130327504.png",
  },
  {
    title: "Enterprise Security Reinforcement",
    description: "Implemented zero-trust architecture and proactive threat monitoring across distributed environments.",
    metric: "Zero Breaches",
    category: "Cybersecurity",
    image: "/case_study_security_1779130342583.png",
  },
];

export function CaseStudies() {
  return (
    <section className="py-24 relative z-10 bg-brand-primary/50 border-y border-brand-text/5">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:flex md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-medium text-brand-success tracking-wider uppercase mb-3">
              Customer Success Stories
            </h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-text mb-6">
              Proven Outcomes for Ambitious Enterprises
            </h3>
          </div>
          <Button variant="outline" className="hidden md:flex">
            View All Case Studies
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-3xl group hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={study.image} 
                  alt={study.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-transparent"></div>
                <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                  <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-brand-accent-blue/20 text-brand-accent-cyan uppercase tracking-widest border border-brand-accent-blue/30 backdrop-blur-sm">
                    {study.category}
                  </span>
                  <span className="text-brand-success font-mono font-bold text-xs bg-brand-success/10 px-2 py-1 rounded-full border border-brand-success/20 backdrop-blur-sm">
                    {study.metric}
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-xl md:text-2xl font-bold text-brand-text mb-4 leading-tight group-hover:text-brand-accent-cyan transition-colors">
                  {study.title}
                </h4>
                <p className="text-brand-muted flex-grow mb-8 text-sm">
                  {study.description}
                </p>
                
                <Link href="#" className="inline-flex items-center gap-2 text-sm font-medium text-brand-text group-hover:text-brand-accent-cyan transition-colors">
                  Read Full Story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="w-full">
            View All Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
}
