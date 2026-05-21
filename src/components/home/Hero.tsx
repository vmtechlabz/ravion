"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-36 pb-12 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-accent-blue/20 rounded-full blur-[120px] mix-blend-screen opacity-60"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-brand-accent-cyan/10 rounded-full blur-[150px] mix-blend-screen opacity-50"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        {/* Neural Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-brand-accent-blue/30 text-brand-accent-cyan text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-brand-accent-cyan animate-pulse"></span>
            Engineering the Future of Digital Business
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-brand-text tracking-tight leading-tight mb-8">
            Accelerating Enterprise <br className="hidden md:block" />
            Transformation Through <br className="hidden md:block" />
            <span className="text-gradient">Cloud, AI & Intelligent IT</span>
          </h1>
          
          <p className="text-lg md:text-xl text-brand-muted max-w-2xl mx-auto mb-12">
            We help organizations modernize infrastructure, strengthen security, and unlock operational efficiency with next-generation digital solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto">
                Talk to an Expert
              </Button>
            </Link>
            <Link href="/solutions">
              <Button size="lg" variant="outline" className="w-full sm:w-auto glass-hover">
                Explore Solutions
              </Button>
            </Link>
          </div>
          
          <p className="text-sm text-brand-muted/70 font-medium tracking-wide">
            Trusted by ambitious businesses building the future.
          </p>
        </motion.div>

        {/* Dashboard mockups/floating elements placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-20 relative mx-auto max-w-5xl h-[560px] glass rounded-2xl border-brand-text/10 overflow-hidden hidden md:block shadow-2xl"
        >
          <div className="absolute top-0 inset-x-0 h-12 bg-brand-text/5 border-b border-brand-text/5 flex items-center px-4 gap-2 z-20 backdrop-blur-sm">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="ml-4 px-3 py-1 rounded-md bg-brand-text/5 text-[10px] text-brand-muted font-mono flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-brand-accent-cyan animate-pulse"></span>
              ravion-it-command-center.io
            </div>
          </div>
          <div className="absolute inset-0 pt-12">
            <img 
              src="/hero_realistic_1779130247426.png" 
              alt="Enterprise IT Command Center Dashboard" 
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
