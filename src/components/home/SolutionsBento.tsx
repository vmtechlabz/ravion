"use client";

import { motion } from "framer-motion";
import { Cloud, ShieldCheck, Cpu, Headphones, LayoutGrid, Building2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const solutions = [
  {
    title: "Public Cloud & Modern Infrastructure",
    description: "Accelerate your cloud journey with strategic migration and modernization across AWS, Azure, and Google Cloud.",
    icon: <Cloud className="w-8 h-8 text-brand-accent-cyan" />,
    colSpan: "md:col-span-2",
    href: "/solutions/public-cloud"
  },
  {
    title: "Modern Workplace",
    description: "Empower your teams with secure, collaborative, and productive digital environments.",
    icon: <LayoutGrid className="w-8 h-8 text-purple-400" />,
    colSpan: "md:col-span-1",
    href: "/solutions/modern-workplace"
  },
  {
    title: "Software Asset Management",
    description: "Optimize software spend, manage lifecycles, and ensure strict licensing compliance.",
    icon: <Headphones className="w-8 h-8 text-brand-text" />,
    colSpan: "md:col-span-1",
    href: "/solutions/sam"
  },
  {
    title: "Security",
    description: "Defend your enterprise against sophisticated threats with robust zero trust frameworks.",
    icon: <ShieldCheck className="w-8 h-8 text-brand-success" />,
    colSpan: "md:col-span-1",
    href: "/solutions/security"
  },
  {
    title: "AI & Data",
    description: "Unlock the value of enterprise data with advanced AI, predictive analytics, and machine learning.",
    icon: <Cpu className="w-8 h-8 text-brand-accent-blue" />,
    colSpan: "md:col-span-1",
    href: "/solutions/ai-data"
  },
];

export function SolutionsBento() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:flex md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-medium text-brand-accent-blue tracking-wider uppercase mb-3">
              Featured Solutions
            </h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold text-brand-text mb-6 leading-tight">
              Enterprise Grade Solutions for the Modern Era
            </h3>
          </div>
          <Link href="/solutions" className="hidden md:inline-flex items-center gap-2 text-brand-muted hover:text-brand-text transition-colors group">
            View all solutions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(280px,auto)]">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass rounded-3xl p-8 flex flex-col justify-between group overflow-hidden relative ${solution.colSpan}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-blue/0 to-brand-accent-blue/0 group-hover:from-brand-accent-blue/5 group-hover:to-brand-accent-cyan/5 transition-colors duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-text/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-brand-text/5">
                  {solution.icon}
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-brand-text mb-3">{solution.title}</h4>
                <p className="text-brand-muted line-clamp-3">{solution.description}</p>
              </div>

              <div className="relative z-10 mt-8">
                <Link href={solution.href} className="inline-flex items-center gap-2 text-sm font-medium text-brand-accent-cyan group-hover:text-brand-text transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </div>
            </motion.div>
          ))}
          
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="md:col-span-1 glass rounded-3xl p-8 flex flex-col justify-center items-center text-center group border-dashed border-brand-text/20 hover:border-brand-accent-blue/50 transition-colors relative"
            >
              <Building2 className="w-10 h-10 text-brand-muted mb-4 group-hover:text-brand-text transition-colors" />
              <h4 className="text-lg font-bold text-brand-text mb-2">Advanced Technology Center</h4>
              <p className="text-sm text-brand-muted mb-6">A collaborative ecosystem for research, testing, and advanced proofs of concepts.</p>
              <Link href="/solutions/atc">
                <Button variant="outline" size="sm">Explore Labs</Button>
              </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
