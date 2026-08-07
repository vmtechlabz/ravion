"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { 
    name: "About", 
    href: "/about",
    dropdownItems: [
      { name: "Company", href: "/about/company" },
    ]
  },
  { 
    name: "Solutions", 
    href: "/solutions", 
    dropdownItems: [
      { name: "Public Cloud & Modern Infrastructure", href: "/solutions/public-cloud" },
      { name: "Modern Workplace", href: "/solutions/modern-workplace" },
      { name: "Software Asset Management", href: "/solutions/sam" },
      { name: "Security", href: "/solutions/security" },
      { name: "AI & Data", href: "/solutions/ai-data" },
      { name: "Advanced Technology Center (ATC)", href: "/solutions/atc" },
    ]
  },
  { 
    name: "Partners", 
    href: "/partners", 
    dropdownItems: [
      { name: "Diamond Partners", href: "/partners/diamond" },
      { name: "Partner Tiers", href: "/partners/tiers" },
    ]
  },
  { 
    name: "Insights", 
    href: "/insights",
    dropdownItems: [
      { name: "Resource Center", href: "/insights/resources" },
      { name: "Blogs", href: "/insights/blogs" },
      { name: "Case Studies", href: "/insights/case-studies" },
      { name: "Events", href: "/insights/events" },
    ]
  }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoSrc = mounted && resolvedTheme === "dark" ? "/logo.png" : "/logo-light.png";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-brand-primary/80 backdrop-blur-lg border-brand-text/10 py-1 shadow-lg"
          : "bg-transparent border-transparent py-2"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group">
          <img 
            src={logoSrc}
            alt="Ravion Logo" 
            className="w-24 h-24 object-contain transition-all duration-300 group-hover:scale-105" 
          />
        </Link>


        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {mounted && navItems.map((item) => (
            <div key={item.name} className="relative group">
              <Link
                href={item.href}
                className="text-sm font-medium text-brand-muted hover:text-brand-text transition-colors flex items-center gap-1 py-2"
              >
                {item.name}
                {item.dropdownItems && (
                  <ChevronDown className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                )}
              </Link>
              
              {item.dropdownItems && (
                <div className="absolute top-full left-0 mt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="bg-brand-primary border border-brand-text/10 rounded-2xl shadow-xl overflow-hidden glass">
                    <div className="p-2 flex flex-col">
                      {item.dropdownItems.map((dropItem) => (
                        <Link 
                          key={dropItem.name} 
                          href={dropItem.href}
                          className="px-4 py-3 text-sm text-brand-muted hover:text-brand-text hover:bg-brand-text/5 rounded-xl transition-colors"
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />
          <Link href="/contact">
            <Button variant="ghost" size="sm">Talk to an Expert</Button>
          </Link>
          <Link href="/solutions">
            <Button size="sm">Explore Solutions</Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-brand-muted hover:text-brand-text"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mounted && mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-brand-primary/95 backdrop-blur-xl border-b border-brand-text/10 p-6 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <div key={item.name} className="flex flex-col gap-2">
                <Link
                  href={item.href}
                  className="text-lg font-medium text-brand-text transition-colors"
                  onClick={() => !item.dropdownItems && setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.dropdownItems && (
                  <div className="flex flex-col gap-2 pl-4 border-l border-brand-text/10 ml-2">
                    {item.dropdownItems.map((dropItem) => (
                       <Link
                         key={dropItem.name}
                         href={dropItem.href}
                         className="text-sm text-brand-muted hover:text-brand-text transition-colors py-1"
                         onClick={() => setMobileMenuOpen(false)}
                       >
                         {dropItem.name}
                       </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex flex-col gap-3 pt-4 border-t border-brand-text/10">
            <div className="flex justify-center mb-2">
              <ThemeToggle />
            </div>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full justify-center">Talk to an Expert</Button>
            </Link>
            <Link href="/solutions" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full justify-center">Explore Solutions</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
