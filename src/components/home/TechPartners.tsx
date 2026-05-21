"use client";

import { motion } from "framer-motion";

const partners = [
  "Microsoft",
  "AWS",
  "Google Cloud",
  "Cisco",
  "VMware",
  "Fortinet",
  "Oracle",
  "SAP",
];

export function TechPartners() {
  return (
    <section className="py-16 relative z-10 overflow-hidden border-b border-brand-text/5 bg-brand-bg">
      <div className="container mx-auto px-6 mb-8 text-center">
        <h3 className="text-sm font-medium text-brand-muted tracking-wider uppercase">
          Strategic Technology Ecosystem
        </h3>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-brand-bg to-transparent z-10"></div>
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-brand-bg to-transparent z-10"></div>
        
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...partners, ...partners, ...partners].map((partner, index) => (
            <div 
              key={index} 
              className="mx-8 md:mx-16 text-xl md:text-2xl font-bold font-heading text-brand-text/40 hover:text-brand-text transition-colors duration-300"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
