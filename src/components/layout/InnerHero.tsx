"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

interface InnerHeroProps {
  title: string;
  subtitle: string;
  backHref?: string;
  backLabel?: string;
  accentColor?: "blue" | "cyan" | "success";
  imageUrl?: string;
}

export function InnerHero({
  title,
  subtitle,
  backHref = "/",
  backLabel = "Back to Home",
  accentColor = "blue",
  imageUrl,
}: InnerHeroProps) {
  const accent =
    accentColor === "cyan"
      ? "from-brand-accent-cyan"
      : accentColor === "success"
      ? "from-brand-success"
      : "from-brand-accent-blue";

  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden bg-brand-bg">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/10 rounded-full blur-[150px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr ${accent} to-transparent opacity-5 rounded-full blur-[120px] pointer-events-none -translate-x-1/4 translate-y-1/4`} />
      
      <div className="container mx-auto relative z-10">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-text transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          {backLabel}
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-brand-text tracking-tight mb-8 leading-[1.1]">
              {title}
            </h1>
            <p className="text-xl md:text-2xl text-brand-muted font-light leading-relaxed">
              {subtitle}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block relative w-full max-w-[450px] justify-self-center"
          >
            <div className="aspect-square rounded-3xl glass border-brand-text/10 overflow-hidden relative group shadow-2xl">
              {imageUrl ? (
                <>
                  <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[3000ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/50 via-transparent to-transparent pointer-events-none" />
                </>
              ) : (
                <>
                  <div className={`absolute inset-0 bg-gradient-to-br ${accent} to-brand-bg opacity-10 group-hover:opacity-20 transition-opacity duration-700`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-32 h-32 rounded-full border border-brand-text/20 animate-[spin_10s_linear_infinite]" />
                     <div className="w-48 h-48 rounded-full border border-brand-text/10 absolute animate-[spin_15s_linear_infinite_reverse]" />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
