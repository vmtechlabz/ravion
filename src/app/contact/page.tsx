"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Clock, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-bg pt-32 pb-24">
        {/* Header */}
        <div className="container mx-auto px-6 mb-16 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-accent-blue/10 rounded-[100%] blur-[100px] pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 max-w-5xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border-brand-accent-blue/30 text-brand-accent-cyan text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-accent-cyan animate-pulse" />
              Talk to an Expert
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-8 leading-tight">
              Let's Build Something{" "}
              <span className="text-gradient">Extraordinary</span>
            </h1>
            
            <div className="relative rounded-3xl overflow-hidden glass border-brand-text/10 mb-12 shadow-2xl group">
              <img 
                src="/contact_realistic_1779130277807.png" 
                alt="Ravion Expert Team" 
                className="w-full h-[400px] object-cover opacity-90 group-hover:scale-105 transition-transform duration-[3000ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-brand-bg/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <p className="text-brand-muted text-lg max-w-xl text-left hidden md:block">
                  Our team of enterprise architects and consultants are ready to help you design, deploy, and manage your next digital initiative.
                </p>
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-primary bg-brand-secondary"></div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-brand-primary bg-brand-accent-blue flex items-center justify-center text-[10px] font-bold text-brand-text">
                    +20
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3 glass rounded-3xl p-8 md:p-10 border-brand-text/5"
            >
              <h2 className="text-2xl font-bold text-brand-text mb-8">Send us a message</h2>
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-brand-muted font-medium">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="bg-brand-text/5 border border-brand-text/10 rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/40 focus:outline-none focus:border-brand-accent-blue/60 focus:bg-brand-text/8 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-brand-muted font-medium">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="bg-brand-text/5 border border-brand-text/10 rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/40 focus:outline-none focus:border-brand-accent-blue/60 transition-all"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-brand-muted font-medium">Work Email</label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="bg-brand-text/5 border border-brand-text/10 rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/40 focus:outline-none focus:border-brand-accent-blue/60 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-brand-muted font-medium">Company</label>
                  <input
                    type="text"
                    placeholder="Acme Corporation"
                    className="bg-brand-text/5 border border-brand-text/10 rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/40 focus:outline-none focus:border-brand-accent-blue/60 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-brand-muted font-medium">Area of Interest</label>
                  <select className="bg-brand-text/5 border border-brand-text/10 rounded-xl px-4 py-3 text-brand-text focus:outline-none focus:border-brand-accent-blue/60 transition-all appearance-none">
                    <option value="" className="bg-brand-primary">Select a solution area...</option>
                    <option value="cloud" className="bg-brand-primary">Public Cloud & Modern Infrastructure</option>
                    <option value="workplace" className="bg-brand-primary">Modern Workplace</option>
                    <option value="sam" className="bg-brand-primary">Software Asset Management</option>
                    <option value="security" className="bg-brand-primary">Security</option>
                    <option value="ai" className="bg-brand-primary">AI & Data</option>
                    <option value="atc" className="bg-brand-primary">Advanced Technology Center</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-brand-muted font-medium">Tell us about your project</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your challenge or goal..."
                    className="bg-brand-text/5 border border-brand-text/10 rounded-xl px-4 py-3 text-brand-text placeholder:text-brand-muted/40 focus:outline-none focus:border-brand-accent-blue/60 transition-all resize-none"
                  />
                </div>
                <Button size="lg" className="w-full mt-2 group">
                  Submit Request
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <p className="text-xs text-brand-muted/50 text-center">
                  We respect your privacy. Your data will never be shared or sold.
                </p>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {[
                  {
                    icon: <Mail className="w-5 h-5 text-brand-accent-cyan" />,
                    label: "Sales",
                    value: "sales@ravioncloud.com",
                    sub: "For business inquiries",
                    href: "mailto:sales@ravioncloud.com",
                  },
                  {
                    icon: <Mail className="w-5 h-5 text-brand-accent-cyan" />,
                    label: "Support",
                    value: "support@ravioncloud.com",
                    sub: "For technical assistance",
                    href: "mailto:support@ravioncloud.com",
                  },
                  {
                    icon: <Phone className="w-5 h-5 text-brand-success" />,
                    label: "Call Us",
                    value: "+91 9345197622",
                    sub: "Mon–Fri, 9am–6pm IST",
                    href: "tel:+919345197622",
                  },
                  {
                    icon: <MessageCircle className="w-5 h-5 text-brand-success" />,
                    label: "WhatsApp Support",
                    value: "+91 9345197622",
                    sub: "Chat immediately",
                    href: "https://wa.me/919345197622",
                  }
                ].map((item, i) => (
                  <a 
                    key={i} 
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="glass rounded-2xl p-5 flex items-start gap-4 border-brand-text/5 hover:-translate-y-0.5 hover:bg-brand-text/5 transition-all duration-300 block"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-text/5 flex items-center justify-center flex-shrink-0 border border-brand-text/5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-brand-text font-semibold">{item.value}</p>
                      <p className="text-brand-muted text-sm">{item.sub}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Address Card */}
              <div className="glass rounded-2xl p-6 flex flex-col gap-4 border-brand-text/5 mt-2 hover:-translate-y-0.5 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-text/5 flex items-center justify-center flex-shrink-0 border border-brand-text/5">
                    <MapPin className="w-5 h-5 text-brand-accent-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text">Headquarters</h3>
                </div>
                <div className="text-sm text-brand-muted space-y-1.5 ml-[56px]">
                  <p className="font-bold text-brand-text">RAVION IT SOLUTIONS PRIVATE LIMITED</p>
                  <p>Campus 1A, NO.143, RMZ Millenia Business Park</p>
                  <p>Dr. M.G.R. Road, (North Veeranam Salai)</p>
                  <p>Perungudi, Sholinganallur</p>
                  <p>Chennai, Tamil Nadu - 600096, India</p>
                </div>
                <div className="pt-4 border-t border-brand-text/10 mt-2 ml-[56px]">
                  <p className="text-sm font-medium text-brand-text">
                    GST Number: <span className="text-brand-muted">33AAQCR0163E1ZK</span>
                  </p>
                </div>
              </div>

              {/* Assurance box */}
              <div className="glass rounded-2xl p-6 border border-brand-accent-blue/20 bg-brand-accent-blue/5 mt-2">
                <h4 className="text-brand-text font-semibold mb-3">What happens next?</h4>
                <ol className="flex flex-col gap-3 text-sm text-brand-muted list-none">
                  {[
                    "Our team reviews your submission within 4 hours.",
                    "A senior consultant reaches out to schedule a discovery call.",
                    "We prepare a tailored solution proposal for your needs.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-brand-accent-blue/20 text-brand-accent-cyan text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
