"use client";

import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { 
  BookOpen, 
  Award, 
  FileText, 
  Calendar, 
  ArrowRight, 
  Search, 
  Sparkles, 
  Clock, 
  User, 
  Mail,
  ChevronRight
} from "lucide-react";
import { blogPosts } from "./blogs/page";
import { motion } from "framer-motion";
import { useState } from "react";

export default function InsightsHubPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredPost = blogPosts.find(post => post.featured) || blogPosts[0];
  const recentPosts = blogPosts.filter(post => post.slug !== featuredPost.slug).slice(0, 2);

  // Map categories to images
  const categoryImages: Record<string, string> = {
    "AI & Data": "/insight_ai_enterprise_1779130376860.png",
    "Cloud Transformation": "/insight_cloud_infra_1779130391254.png",
    "Security": "/insight_cybersecurity_1779130407953.png",
    "Software Asset Management": "/insight_cloud_infra_1779130391254.png",
    "Modern Workplace": "/insight_cybersecurity_1779130407953.png"
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const hubs = [
    {
      title: "Blogs & Technical Guides",
      description: "Deep-dives into cloud engineering, cybersecurity protocols, SaaS audits, and enterprise AI models.",
      href: "/insights/blogs",
      icon: <BookOpen className="w-6 h-6 text-brand-accent-blue" />,
      color: "blue"
    },
    {
      title: "Case Studies",
      description: "Real-world project deliverables, infrastructure cost optimizations, and architectural upgrades.",
      href: "/insights/case-studies",
      icon: <Award className="w-6 h-6 text-brand-success" />,
      color: "success"
    },
    {
      title: "Resource Center",
      description: "Downloadable whitepapers, service datasheets, planning checklists, and compliance briefs.",
      href: "/insights/resources",
      icon: <FileText className="w-6 h-6 text-brand-accent-cyan" />,
      color: "cyan"
    },
    {
      title: "Events & Webinars",
      description: "Interactive virtual events, technical sandbox laboratories, and live C-level roundtables.",
      href: "/insights/events",
      icon: <Calendar className="w-6 h-6 text-purple-500" />,
      color: "purple"
    }
  ];

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg pt-32 pb-24 overflow-x-hidden">
        {/* Hero Header */}
        <section className="container mx-auto px-6 mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-brand-accent-blue/10 rounded-[100%] blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-accent-cyan mb-4 block">Knowledge Hub</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6 tracking-tight">
              Ravion <span className="text-gradient">Insights & Resources</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-2xl mx-auto mb-8">
              Explore professional perspectives, technical reference architectures, and migration case studies authored by our primary consulting architects.
            </p>
          </div>
        </section>

        {/* Bento Hub Cards */}
        <section className="container mx-auto px-6 mb-20 relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hubs.map((hub) => (
              <Link 
                key={hub.title} 
                href={hub.href}
                className="glass rounded-3xl p-6 border-brand-text/5 hover:border-brand-accent-blue/30 hover:-translate-y-2 transition-all duration-300 flex flex-col group"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/50 border border-brand-text/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {hub.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-text mb-3 leading-tight group-hover:text-brand-accent-cyan transition-colors">
                  {hub.title}
                </h3>
                <p className="text-brand-muted text-xs leading-relaxed mb-6 flex-grow">
                  {hub.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text mt-auto group-hover:text-brand-accent-cyan transition-colors">
                  Explore Hub <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Post Spotlight */}
        <section className="container mx-auto px-6 mb-20 max-w-5xl relative z-10">
          <div className="glass rounded-3xl p-8 md:p-12 border-brand-text/10 bg-gradient-to-br from-brand-secondary to-brand-primary/50 relative overflow-hidden group hover:border-brand-accent-blue/20 transition-all duration-500">
            <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-brand-accent-blue/5 rounded-[100%] blur-[100px] pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent-blue/10 text-brand-accent-blue text-xs font-semibold mb-6">
                  <Sparkles className="w-3.5 h-3.5" /> Featured Analysis
                </div>
                <h2 className="text-2xl md:text-4xl font-bold font-heading text-brand-text mb-4 group-hover:text-brand-accent-cyan transition-colors leading-tight">
                  <Link href={`/insights/blogs/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-brand-muted mb-6">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {featuredPost.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {featuredPost.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}</span>
                </div>

                <Link href={`/insights/blogs/${featuredPost.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent-blue hover:text-brand-accent-cyan transition-colors">
                  Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="lg:col-span-5 h-[260px] rounded-2xl overflow-hidden border border-brand-text/5 relative shadow-xl">
                <img 
                  src={categoryImages[featuredPost.category] || "/insight_ai_enterprise_1779130376860.png"}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[2000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/50 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Articles Grid */}
        <section className="container mx-auto px-6 mb-20 max-w-6xl relative z-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-brand-text">Recent Publications</h2>
            <Link href="/insights/blogs" className="text-xs font-bold text-brand-accent-blue hover:text-brand-accent-cyan transition-colors flex items-center gap-1">
              View all articles <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recentPosts.map((post) => (
              <article 
                key={post.slug} 
                className="glass rounded-3xl p-6 border-brand-text/5 hover:-translate-y-1 transition-transform duration-300 flex flex-col group"
              >
                <div className="aspect-[2/1] rounded-2xl overflow-hidden border border-brand-text/5 mb-6 relative">
                  <img 
                    src={categoryImages[post.category] || "/insight_cloud_infra_1779130391254.png"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-bg/85 backdrop-blur-sm text-brand-text border border-brand-text/10 uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-brand-text mb-3 leading-snug group-hover:text-brand-accent-cyan transition-colors">
                  <Link href={`/insights/blogs/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                
                <p className="text-brand-muted text-xs leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-[11px] text-brand-muted pt-4 border-t border-brand-text/5 mt-auto">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author.split(",")[0]}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter Signup & Support CTA */}
        <section className="container mx-auto px-6 max-w-5xl">
          <div className="glass rounded-3xl p-12 text-center border-brand-text/10 relative overflow-hidden bg-gradient-to-br from-brand-secondary to-brand-primary">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-brand-accent-blue/5 to-brand-accent-cyan/5 pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-brand-accent-blue/10 flex items-center justify-center mx-auto mb-6 border border-brand-accent-blue/20">
              <Mail className="w-6 h-6 text-brand-accent-blue" />
            </div>
            
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Subscribe to the Ravion Brief
            </h2>
            <p className="text-brand-muted mb-8 relative z-10 max-w-xl mx-auto text-sm leading-relaxed">
              Join enterprise technology leaders who receive our bi-weekly updates on cloud economics, Zero Trust architecture patterns, and LLM implementation pipelines.
            </p>

            {subscribed ? (
              <div className="max-w-md mx-auto p-4 rounded-2xl bg-brand-success/10 border border-brand-success/20 text-brand-success text-sm font-semibold relative z-10">
                Thank you! You have been successfully subscribed to the Ravion Brief.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 relative z-10">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-5 py-3 rounded-xl border border-brand-text/10 bg-brand-bg text-brand-text placeholder:text-brand-muted/40 focus:outline-none focus:border-brand-accent-blue transition-all text-sm"
                />
                <Button type="submit" className="sm:px-6">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
