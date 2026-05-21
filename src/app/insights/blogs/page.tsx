"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { 
  Search, 
  Clock, 
  User, 
  Calendar, 
  ArrowRight,
  TrendingUp,
  Sparkles
} from "lucide-react";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Cloud Transformation" | "Security" | "AI & Data" | "Software Asset Management" | "Modern Workplace";
  readTime: string;
  date: string;
  author: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "the-future-of-ai-driven-enterprise-operations",
    title: "The Future of AI-Driven Enterprise Operations",
    excerpt: "Discover how Fortune 500 businesses are operationalizing Large Language Models securely, scaling their vector search databases, and automating key backend operations.",
    category: "AI & Data",
    readTime: "6 min read",
    date: "May 12, 2026",
    author: "Dr. Ananya Sen, AI & Data Principal",
    featured: true
  },
  {
    slug: "building-resilient-hybrid-cloud-infrastructure",
    title: "Building Resilient Hybrid Cloud Infrastructure",
    excerpt: "A technical guide to implementing zero-downtime multi-cloud failover databases, active-active topologies, and managing egress billing spikes across AWS and Azure.",
    category: "Cloud Transformation",
    readTime: "8 min read",
    date: "May 8, 2026",
    author: "Vikram Malhotra, Cloud Infrastructure Lead"
  },
  {
    slug: "modern-cybersecurity-in-the-ai-era",
    title: "Modern Cybersecurity in the AI Era",
    excerpt: "As deepfakes and automated AI exploits become mainstream, enterprise cybersecurity teams must adapt. Learn how to design predictive cyber threat hunt programs.",
    category: "Security",
    readTime: "7 min read",
    date: "May 1, 2026",
    author: "Sanjay Rao, Principal Threat Analyst"
  },
  {
    slug: "optimizing-software-spend-with-sam",
    title: "Optimizing Software Spend with SAM",
    excerpt: "How enterprise procurement groups are auditing licenses, consolidating unused SaaS seats, and building continuous Software Asset Management (SAM) systems.",
    category: "Software Asset Management",
    readTime: "5 min read",
    date: "April 25, 2026",
    author: "Meera Nair, Director of Software Asset Management"
  },
  {
    slug: "the-rise-of-the-digital-workplace",
    title: "The Rise of the Digital Workplace",
    excerpt: "An architectural guide to deploying secure, unified communications and Intune-managed endpoints for globally distributed engineering teams.",
    category: "Modern Workplace",
    readTime: "5 min read",
    date: "April 18, 2026",
    author: "Rahul Verma, Principal Modern Workplace Architect"
  },
  {
    slug: "zero-trust-beyond-the-buzzword",
    title: "Zero Trust: Beyond the Buzzword",
    excerpt: "A practical, step-by-step roadmap to implementing identity-centric microsegmentation, continuous authentication policies, and phishing-resistant MFA.",
    category: "Security",
    readTime: "8 min read",
    date: "April 10, 2026",
    author: "Sanjay Rao, Principal Threat Analyst"
  }
];

const categories = ["All", "Cloud Transformation", "Security", "AI & Data", "Software Asset Management", "Modern Workplace"];

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find(post => post.featured);

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg pt-32 pb-24 overflow-x-hidden">
        {/* Blog Hero Header */}
        <section className="container mx-auto px-6 mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-brand-accent-cyan/10 rounded-[100%] blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-accent-blue mb-4 block">Knowledge Hub</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6 tracking-tight">
              Ravion <span className="text-gradient">Insights & Blog</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-2xl mx-auto mb-10">
              Technical articles, deployment strategies, and engineering insights curated by our principal architects and cybersecurity teams.
            </p>

            {/* Search Input Bar */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles, authors, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-full border border-brand-text/15 bg-brand-secondary text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-accent-cyan transition-colors text-sm shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* Category Selector Tabs */}
        <section className="container mx-auto px-6 mb-12 relative z-10 max-w-6xl">
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-brand-text/10 pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-brand-accent-blue text-white shadow-md shadow-brand-accent-blue/20"
                    : "bg-brand-secondary text-brand-muted hover:text-brand-text border border-brand-text/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Post (Only show if on 'All' and search query is empty) */}
        {selectedCategory === "All" && searchQuery === "" && featuredPost && (
          <section className="container mx-auto px-6 mb-16 max-w-5xl relative z-10">
            <div className="glass rounded-3xl p-8 md:p-12 border-brand-text/10 bg-gradient-to-br from-brand-secondary to-brand-primary/50 relative overflow-hidden group hover:border-brand-accent-blue/20 transition-all duration-500">
              <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-brand-accent-blue/5 rounded-[100%] blur-[100px] pointer-events-none"></div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent-blue/10 text-brand-accent-blue text-xs font-semibold mb-6">
                    <Sparkles className="w-3.5 h-3.5" /> Featured Post
                  </div>
                  <h2 className="text-2xl md:text-4xl font-bold font-heading text-brand-text mb-4 group-hover:text-brand-accent-cyan transition-colors">
                    <Link href={`/insights/blogs/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="text-brand-muted text-sm md:text-base leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-brand-muted">
                    <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {featuredPost.author}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {featuredPost.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                  </div>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end lg:h-full lg:items-end">
                  <Link href={`/insights/blogs/${featuredPost.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent-blue hover:text-brand-accent-cyan group-hover:translate-x-2 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Blog Post Card Grid */}
        <section className="container mx-auto px-6 max-w-6xl relative z-10">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts
                .filter(post => !(selectedCategory === "All" && searchQuery === "" && post.featured))
                .map((post) => (
                  <article 
                    key={post.slug} 
                    className="glass rounded-2xl p-6 border-brand-text/5 hover:-translate-y-2 transition-all duration-300 flex flex-col group"
                  >
                    <div className="mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-text/5 text-brand-muted">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-brand-text mb-3 leading-snug group-hover:text-brand-accent-cyan transition-colors">
                      <Link href={`/insights/blogs/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-brand-muted text-xs leading-relaxed mb-6 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="pt-4 border-t border-brand-text/10 mt-auto flex flex-col gap-3">
                      <div className="flex items-center justify-between text-[11px] text-brand-muted">
                        <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author.split(",")[0]}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                      </div>
                      
                      <Link 
                        href={`/insights/blogs/${post.slug}`} 
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-blue group-hover:text-brand-accent-cyan transition-colors"
                      >
                        Read Full Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </article>
                ))}
            </div>
          ) : (
            <div className="text-center py-20 glass rounded-3xl border-brand-text/10">
              <p className="text-brand-muted text-lg mb-2">No articles found matching your criteria.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                className="text-brand-accent-blue text-sm font-semibold hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
