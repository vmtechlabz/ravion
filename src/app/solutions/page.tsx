"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { 
  Cloud, 
  ShieldAlert, 
  Cpu, 
  Users2, 
  Coins, 
  Binary, 
  ChevronRight,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Zap,
  Globe2
} from "lucide-react";
import Link from "next/link";

interface SolutionItem {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  iconColor: string;
  metrics: string;
  metricsLabel: string;
}

const solutionsList: SolutionItem[] = [
  {
    slug: "public-cloud",
    title: "Public Cloud & Modern Infrastructure",
    subtitle: "AWS, Azure, and Data Center Modernization",
    description: "Accelerate your migration, deploy declarative Infrastructure as Code (IaC), and automate backup failovers for maximum enterprise operational resilience.",
    icon: Cloud,
    iconColor: "text-brand-accent-blue bg-brand-accent-blue/10 border-brand-accent-blue/20",
    metrics: "40%",
    metricsLabel: "Average OpEx reduction"
  },
  {
    slug: "security",
    title: "Security & Zero Trust Architectures",
    subtitle: "Identity Governance & Threat Prevention",
    description: "Secure your endpoints, enforce conditional access, and isolate threat movements with network microsegmentation and SOC detection strategies.",
    icon: ShieldAlert,
    iconColor: "text-red-500 bg-red-500/10 border-red-500/20",
    metrics: "99.9%",
    metricsLabel: "Threat isolation speed"
  },
  {
    slug: "ai-data",
    title: "AI, Machine Learning & Data Systems",
    subtitle: "RAG Pipelines & Agentic Workflows",
    description: "Build robust vector databases, design LLM prompt guardrails, and implement autonomous software agents that automate enterprise tasks securely.",
    icon: Cpu,
    iconColor: "text-brand-accent-cyan bg-brand-accent-cyan/10 border-brand-accent-cyan/20",
    metrics: "10x",
    metricsLabel: "Faster business analytics"
  },
  {
    slug: "sam",
    title: "Software Asset Management (SAM)",
    subtitle: "SaaS Auditing & Spend Optimization",
    description: "Optimize enterprise licensing models, audit vendor contracts, consolidate software seats, and prepare defense posture for Tier 1 audits.",
    icon: Coins,
    iconColor: "text-brand-success bg-brand-success/10 border-brand-success/20",
    metrics: "$2M+",
    metricsLabel: "Average annual savings"
  },
  {
    slug: "modern-workplace",
    title: "Modern Workplace Ecosystem",
    subtitle: "Microsoft 365, Teams & Intune Provisioning",
    description: "Empower distributed teams with unified communications, Single Sign-On (SSO), and zero-touch device provisioning (Windows Autopilot).",
    icon: Users2,
    iconColor: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    metrics: "15 min",
    metricsLabel: "Device provisioning time"
  },
  {
    slug: "atc",
    title: "Advanced Technology Center (ATC)",
    subtitle: "Cyber Ranges & Technical Sandboxes",
    description: "Simulate advanced threat vectors, validate infrastructure blueprints, and perform rigorous Proof of Concepts (PoC) before production releases.",
    icon: Binary,
    iconColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    metrics: "0",
    metricsLabel: "Unvalidated production changes"
  }
];

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg pt-32 pb-24 overflow-x-hidden">
        {/* Solutions Header Hero */}
        <section className="container mx-auto px-6 mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-brand-accent-blue/10 rounded-[100%] blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-accent-cyan mb-4 block">Enterprise Services</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6 tracking-tight">
              Architecting the <span className="text-gradient">Next Generation</span> of IT
            </h1>
            <p className="text-brand-muted text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              We design, build, and support enterprise-grade systems across cloud platforms, cybersecurity networks, data pipelines, and workspace devices.
            </p>
          </div>
        </section>

        {/* Dynamic Solutions Bento Grid */}
        <section className="container mx-auto px-6 mb-24 relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutionsList.map((sol) => {
              const IconComp = sol.icon;
              return (
                <div 
                  key={sol.slug} 
                  className="glass rounded-3xl p-8 border-brand-text/5 hover:border-brand-accent-blue/30 hover:-translate-y-2 transition-all duration-300 flex flex-col group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${sol.iconColor}`}>
                      <IconComp className="w-7 h-7" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-brand-text leading-none">{sol.metrics}</div>
                      <div className="text-[10px] text-brand-muted font-semibold uppercase tracking-wider">{sol.metricsLabel}</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-brand-text mb-2 leading-snug group-hover:text-brand-accent-cyan transition-colors">
                    <Link href={`/solutions/${sol.slug}`}>
                      {sol.title}
                    </Link>
                  </h3>
                  <div className="text-xs font-semibold text-brand-accent-blue mb-4">{sol.subtitle}</div>
                  
                  <p className="text-brand-muted text-sm leading-relaxed mb-8 flex-grow">
                    {sol.description}
                  </p>

                  <Link 
                    href={`/solutions/${sol.slug}`} 
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-text hover:text-brand-accent-cyan mt-auto group-hover:translate-x-2 transition-all"
                  >
                    Explore Capabilities <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Global Delivery Capabilities */}
        <section className="container mx-auto px-6 mb-24 max-w-6xl relative z-10">
          <div className="glass rounded-3xl p-8 md:p-12 border-brand-text/10 bg-gradient-to-br from-brand-secondary to-brand-primary/50 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-brand-accent-cyan/5 rounded-[100%] blur-[80px] pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent-cyan/10 text-brand-accent-cyan text-xs font-semibold mb-6">
                  <Globe2 className="w-3.5 h-3.5" /> High-Performance Delivery
                </div>
                <h2 className="text-3xl font-heading font-bold text-brand-text mb-6">Uncompromising Quality & Service SLA</h2>
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  All consulting engagements are structured with strict outcome-based deliverables. We do not place bodies on seats; we provide engineering pods equipped with blueprints, testing systems, and SLA accountability.
                </p>
                
                <ul className="space-y-3">
                  <li className="flex items-center gap-2.5 text-xs text-brand-muted">
                    <Zap className="w-4 h-4 text-brand-accent-cyan" /> 2-hour emergency response for security incidents.
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-brand-muted">
                    <Zap className="w-4 h-4 text-brand-accent-cyan" /> 100% automated infrastructure code validation.
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-brand-muted">
                    <Zap className="w-4 h-4 text-brand-accent-cyan" /> Regular cadence reviews with lead solutions architects.
                  </li>
                </ul>
              </div>

              <div className="bg-brand-primary/50 border border-brand-text/5 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-brand-accent-blue font-extrabold text-3xl">01</div>
                  <div>
                    <h4 className="font-bold text-brand-text text-sm">Validate Architecture</h4>
                    <p className="text-brand-muted text-xs">Run proof of concepts in our Cyber Range sandbox environments first.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-brand-accent-blue font-extrabold text-3xl">02</div>
                  <div>
                    <h4 className="font-bold text-brand-text text-sm">Declarative Orchestration</h4>
                    <p className="text-brand-muted text-xs">Deploy configurations using IaC templates with zero manual console drift.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-brand-accent-blue font-extrabold text-3xl">03</div>
                  <div>
                    <h4 className="font-bold text-brand-text text-sm">Managed Optimization</h4>
                    <p className="text-brand-muted text-xs">Review license right-sizing, cost graphs, and traffic rules continuously.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global CTA Banner */}
        <section className="container mx-auto px-6">
          <div className="glass rounded-3xl p-12 text-center border-brand-text/10 relative overflow-hidden max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent-blue/5 to-brand-accent-cyan/5"></div>
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Ready to modernise your infrastructure?
            </h2>
            <p className="text-brand-muted mb-8 relative z-10 max-w-lg mx-auto">
              Schedule a design session with our certified enterprise engineers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
              <Link href="/contact">
                <Button size="lg">Talk to an Expert <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </Link>
              <Link href="/insights/case-studies">
                <Button size="lg" variant="outline">View Case Studies</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
