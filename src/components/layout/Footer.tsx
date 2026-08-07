"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => { setMounted(true); }, []);

  const logoSrc = mounted && resolvedTheme === "dark" ? "/logo.png" : "/logo-light.png";

  return (
    <footer className="bg-brand-primary border-t border-brand-text/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-6 group">
              <img 
                src={logoSrc}
                alt="Ravion Logo" 
                className="w-12 h-12 object-contain transition-all duration-300 group-hover:scale-105" 
              />
            </Link>
            <p className="text-brand-muted max-w-sm mb-8">
              Transforming businesses through intelligent technology solutions. We help organizations modernize infrastructure, strengthen security, and unlock operational efficiency.
            </p>
          </div>

          <div>
            <h4 className="text-brand-text font-medium mb-6">Solutions</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li>
                <Link href="/solutions/public-cloud" className="hover:text-brand-text transition-colors">Cloud Transformation</Link>
              </li>
              <li>
                <Link href="/solutions/security" className="hover:text-brand-text transition-colors">Cybersecurity</Link>
              </li>
              <li>
                <Link href="/solutions/ai-data" className="hover:text-brand-text transition-colors">Data & AI</Link>
              </li>
              <li>
                <Link href="/solutions/modern-workplace" className="hover:text-brand-text transition-colors">Managed IT Services</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-text font-medium mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li>
                <Link href="/about" className="hover:text-brand-text transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/insights/case-studies" className="hover:text-brand-text transition-colors">Case Studies</Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-brand-text transition-colors">Insights</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-text font-medium mb-6">Connect</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li>
                <Link href="/contact" className="flex items-center gap-1 hover:text-brand-text transition-colors group">
                  Contact Us <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center gap-1 hover:text-brand-text transition-colors group">
                  LinkedIn <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center gap-1 hover:text-brand-text transition-colors group">
                  Twitter <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-text/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-muted">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
            <p>© {currentYear} Ravion IT Consulting Pvt Ltd. All rights reserved.</p>
            <span className="hidden md:inline opacity-50">|</span>
            <p>Developed by <a href="https://www.vmtechlabs.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-brand-accent-cyan hover:text-brand-accent-blue transition-colors">VM TechLabs</a></p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-brand-text transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-text transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
