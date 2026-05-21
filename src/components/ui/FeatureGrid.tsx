"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Feature {
  title: string;
  description: string;
  icon?: ReactNode;
  href?: string;
}

interface FeatureGridProps {
  title?: string;
  description?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
}

export function FeatureGrid({ title, description, features, columns = 3 }: FeatureGridProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="py-24 px-6 bg-brand-bg relative">
      <div className="container mx-auto">
        {(title || description) && (
          <div className="mb-16 max-w-3xl">
            {title && <h2 className="text-3xl md:text-5xl font-heading font-bold text-brand-text mb-6">{title}</h2>}
            {description && <p className="text-xl text-brand-muted">{description}</p>}
          </div>
        )}
        
        <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-3xl p-8 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden flex flex-col"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-blue/0 to-brand-accent-cyan/0 group-hover:from-brand-accent-blue/5 group-hover:to-brand-accent-cyan/5 transition-colors duration-500" />
              
              <div className="relative z-10 flex flex-col flex-grow">
                {feature.icon ? (
                  <div className="w-14 h-14 rounded-2xl bg-brand-primary/50 border border-brand-text/10 flex items-center justify-center mb-6 text-brand-text group-hover:scale-110 transition-transform duration-500">
                    {feature.icon}
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-brand-accent-blue/10 flex items-center justify-center mb-6 border border-brand-accent-blue/20">
                    <div className="w-3 h-3 rounded-full bg-brand-accent-blue/60" />
                  </div>
                )}
                
                <h3 className="text-xl font-bold text-brand-text mb-4 leading-tight group-hover:text-brand-accent-cyan transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  {feature.description}
                </p>

                {feature.href && (
                  <div className="mt-auto pt-4">
                    <Link href={feature.href} className="inline-flex items-center gap-2 text-sm font-medium text-brand-text group-hover:text-brand-accent-cyan transition-colors">
                      Learn more <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
