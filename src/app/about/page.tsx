"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { 
  Shield, 
  Target, 
  Lightbulb, 
  Award, 
  Building, 
  Users, 
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Fingerprint
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg pt-32 pb-24 overflow-x-hidden">
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-brand-accent-blue/10 rounded-[100%] blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-accent-cyan mb-4 block">About Ravion</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6 tracking-tight">
              We Bridge the Gap Between <br />
              <span className="text-gradient">Ambition & Execution</span>
            </h1>
            <p className="text-brand-muted text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Ravion is a next-generation technology consulting firm. We help enterprise organizations modernize infrastructure, accelerate cloud transformation, and design secure AI ecosystems.
            </p>
          </div>
        </section>

        {/* Corporate Summary & Stats */}
        <section className="container mx-auto px-6 mb-24 relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="glass rounded-3xl p-8 md:p-12 border-brand-text/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent-cyan/10 rounded-full blur-2xl"></div>
              <h2 className="text-3xl font-heading font-bold text-brand-text mb-6">Our Narrative</h2>
              <p className="text-brand-muted mb-6 leading-relaxed">
                Founded with a vision to deliver unbiased, expert technical execution, Ravion has grown into a trusted advisor for organizations navigating complex hybrid cloud architectures, regulatory compliances, and digital workplace modernizations.
              </p>
              <p className="text-brand-muted leading-relaxed">
                We believe that modern technology should not be a barrier to business speed. Our engineers, architects, and compliance experts design systems that reduce friction, lock down attack surfaces, and maximize software investments.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="glass rounded-2xl p-6 border-brand-text/5 text-center">
                <div className="text-4xl md:text-5xl font-extrabold text-brand-accent-blue mb-2">200+</div>
                <div className="text-sm font-semibold text-brand-text mb-1">Expert Consultants</div>
                <div className="text-xs text-brand-muted">AWS, Azure, CISSP certified</div>
              </div>

              <div className="glass rounded-2xl p-6 border-brand-text/5 text-center">
                <div className="text-4xl md:text-5xl font-extrabold text-brand-accent-cyan mb-2">99.2%</div>
                <div className="text-sm font-semibold text-brand-text mb-1">Client Retention</div>
                <div className="text-xs text-brand-muted">Partnership driven approach</div>
              </div>

              <div className="glass rounded-2xl p-6 border-brand-text/5 text-center">
                <div className="text-4xl md:text-5xl font-extrabold text-brand-success mb-2">40%</div>
                <div className="text-sm font-semibold text-brand-text mb-1">Average OpEx Savings</div>
                <div className="text-xs text-brand-muted">Through SAM and optimization</div>
              </div>

              <div className="glass rounded-2xl p-6 border-brand-text/5 text-center">
                <div className="text-4xl md:text-5xl font-extrabold text-brand-text mb-2">24/7</div>
                <div className="text-sm font-semibold text-brand-text mb-1">Security Operations</div>
                <div className="text-xs text-brand-muted">Continuous threat hunting</div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="container mx-auto px-6 mb-24 relative z-10 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4">Our Foundations</h2>
            <p className="text-brand-muted max-w-xl mx-auto">We are governed by values that ensure delivery excellence and absolute operational integrity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-accent-blue/10 flex items-center justify-center mb-6 border border-brand-accent-blue/20">
                <Target className="w-6 h-6 text-brand-accent-blue" />
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-4">Our Mission</h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                To serve as the definitive technical implementation partner for enterprises navigating digital migration, ensuring systems are resilient, automated, and secure.
              </p>
            </div>

            <div className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-accent-cyan/10 flex items-center justify-center mb-6 border border-brand-accent-cyan/20">
                <Lightbulb className="w-6 h-6 text-brand-accent-cyan" />
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-4">Our Vision</h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                A digitally unified corporate ecosystem where every workforce can utilize generative AI and dynamic cloud scalability securely, safely, and cost-effectively.
              </p>
            </div>

            <div className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-success/10 flex items-center justify-center mb-6 border border-brand-success/20">
                <Shield className="w-6 h-6 text-brand-success" />
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-4">Our Values</h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                Architectural discipline, compliance adherence, continuous testing, and putting long-term engineering partnership ahead of short-term margins.
              </p>
            </div>
          </div>
        </section>

        {/* Certifications and Compliance */}
        <section className="container mx-auto px-6 mb-24 max-w-6xl relative z-10">
          <div className="glass rounded-3xl p-8 md:p-12 border-brand-text/5 bg-gradient-to-br from-brand-secondary to-brand-primary">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
              <div className="max-w-md">
                <div className="w-12 h-12 rounded-xl bg-brand-accent-blue/10 flex items-center justify-center mb-6 border border-brand-accent-blue/20">
                  <Award className="w-6 h-6 text-brand-accent-blue" />
                </div>
                <h2 className="text-3xl font-heading font-bold text-brand-text mb-4">Enterprise Compliance & Certifications</h2>
                <p className="text-brand-muted text-sm leading-relaxed">
                  Ravion maintains active compliance with global security regulations and standards to guarantee the confidentiality and integrity of your corporate workloads.
                </p>
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-5 h-5 text-brand-success mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-brand-text text-sm">ISO 27001 Certified</h4>
                    <p className="text-brand-muted text-xs">Standardized Information Security Management System (ISMS) controls.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle className="w-5 h-5 text-brand-success mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-brand-text text-sm">SOC 2 Type II Audited</h4>
                    <p className="text-brand-muted text-xs">Verified security, availability, and confidentiality protocols.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle className="w-5 h-5 text-brand-success mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-brand-text text-sm">HIPAA Compliance Ready</h4>
                    <p className="text-brand-muted text-xs">Workforce security measures tailored for healthcare environments.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle className="w-5 h-5 text-brand-success mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-brand-text text-sm">GDPR Aligned Controls</h4>
                    <p className="text-brand-muted text-xs">Enhanced user privacy and automated cloud residency setups.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="container mx-auto px-6">
          <div className="glass rounded-3xl p-12 text-center border-brand-text/10 relative overflow-hidden max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent-blue/5 to-brand-accent-cyan/5"></div>
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Want to see our team in action?
            </h2>
            <p className="text-brand-muted mb-8 relative z-10 max-w-xl mx-auto">
              Schedule a technical briefing session or request a walkthrough of our Advanced Technology Center capabilities.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
              <Link href="/contact">
                <Button size="lg">Talk to an Expert <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </Link>
              <Link href="/careers">
                <Button size="lg" variant="outline">Browse Careers</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
