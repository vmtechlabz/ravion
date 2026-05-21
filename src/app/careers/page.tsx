"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Sparkles, 
  GraduationCap, 
  Heart, 
  Globe, 
  ChevronRight, 
  X, 
  CheckCircle,
  FileText,
  User,
  Mail,
  Send
} from "lucide-react";

interface Role {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
}

const openRoles: Role[] = [
  {
    id: "cloud-architect",
    title: "Senior Enterprise Cloud Architect",
    department: "Cloud Transformation",
    location: "Bengaluru, India (Hybrid)",
    type: "Full-time",
    experience: "8-12 years",
    description: "Lead the design and execution of multi-cloud architectures (AWS/Azure) for Fortune 500 manufacturing and finance clients.",
    requirements: [
      "Expert knowledge of AWS Well-Architected Framework or Azure Cloud Adoption Framework.",
      "Proven experience with Terraform, Kubernetes (EKS/AKS), and CI/CD pipelines.",
      "AWS Certified Solutions Architect Professional or Microsoft Azure Solutions Architect Expert certification."
    ]
  },
  {
    id: "cyber-security-analyst",
    title: "Lead Cybersecurity & Threat Analyst",
    department: "Security Services",
    location: "Mumbai, India (Remote / Hybrid)",
    type: "Full-time",
    experience: "5-8 years",
    description: "Architect and implement modern Zero Trust security frameworks and manage threat detection in SOC environments.",
    requirements: [
      "Deep understanding of Zero Trust architecture, identity management, and network security policies.",
      "Experience with Microsoft Sentinel, Crowdstrike, or other industry-leading SIEM/EDR platforms.",
      "CISSP, CISM, or equivalent advanced security credentials."
    ]
  },
  {
    id: "ai-data-engineer",
    title: "Senior AI & Data Platform Engineer",
    department: "AI & Data Solutions",
    location: "Bengaluru, India (Hybrid)",
    type: "Full-time",
    experience: "4-7 years",
    description: "Design robust data pipelines and deploy enterprise-scale generative AI and machine learning models in production.",
    requirements: [
      "Strong Python/Scala development skills with experience in PySpark, Databricks, or Snowflake.",
      "Hands-on experience deploying Large Language Models (LLMs) with LangChain or LlamaIndex.",
      "Familiarity with cloud data warehousing practices and vector databases."
    ]
  },
  {
    id: "sam-consultant",
    title: "Enterprise Software Asset Management Lead",
    department: "Software Asset Management",
    location: "Pune, India (Hybrid)",
    type: "Full-time",
    experience: "6-10 years",
    description: "Help enterprises optimize software spend, manage compliance risk, and negotiate major vendor agreements.",
    requirements: [
      "Deep expertise in licensing rules for Microsoft, Oracle, IBM, and Salesforce.",
      "Proficiency with SAM tooling such as Snow License Manager, Flexera, or ServiceNow.",
      "Strong client negotiation and financial modeling skills."
    ]
  },
  {
    id: "workplace-consultant",
    title: "M365 & Modern Workplace Architect",
    department: "Modern Workplace",
    location: "Remote (India)",
    type: "Full-time",
    experience: "5-9 years",
    description: "Design secure collaboration solutions using Microsoft 365, Teams, and enterprise endpoint management platforms.",
    requirements: [
      "Advanced proficiency in Microsoft 365 tenant management, Exchange Online, and SharePoint Online.",
      "Hands-on experience with Microsoft Intune (Endpoint Manager) and Autopilot deployment.",
      "Microsoft 365 Certified Enterprise Administrator Expert is highly desired."
    ]
  }
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    portfolio: "",
    message: ""
  });

  const handleApplyClick = (role: Role) => {
    setSelectedRole(role);
    setIsApplying(true);
    setFormSubmitted(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    setTimeout(() => {
      setFormSubmitted(true);
      setFormData({ name: "", email: "", portfolio: "", message: "" });
    }, 1000);
  };

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg pt-32 pb-24 overflow-x-hidden">
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-brand-accent-blue/10 rounded-[100%] blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-text/10 text-brand-accent-cyan text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" /> Build the Future of IT Consulting
            </div>
            
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6 tracking-tight">
              Join Our Team of <span className="text-gradient">Innovators & Builders</span>
            </h1>
            
            <p className="text-brand-muted text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              We empower ambitious talent to tackle the most complex enterprise cloud, security, and AI challenges. Collaborate, grow, and deliver excellence.
            </p>

            <a href="#openings">
              <Button size="lg">Explore Open Roles</Button>
            </a>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="container mx-auto px-6 mb-24 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4">Why Work at Ravion?</h2>
            <p className="text-brand-muted max-w-xl mx-auto">We provide the environment, resources, and freedom for you to thrive and push technical boundaries.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-accent-blue/10 flex items-center justify-center mb-6 border border-brand-accent-blue/20">
                <GraduationCap className="w-6 h-6 text-brand-accent-blue" />
              </div>
              <h3 className="text-lg font-bold text-brand-text mb-3">Continuous Learning</h3>
              <p className="text-brand-muted text-sm leading-relaxed">100% sponsored cloud, architectural, and security certification programs, and access to learning libraries.</p>
            </div>

            <div className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-accent-cyan/10 flex items-center justify-center mb-6 border border-brand-accent-cyan/20">
                <Globe className="w-6 h-6 text-brand-accent-cyan" />
              </div>
              <h3 className="text-lg font-bold text-brand-text mb-3">Hybrid Work Style</h3>
              <p className="text-brand-muted text-sm leading-relaxed">Work dynamically from home or collaborate in our modern hybrid innovation hubs in Bengaluru and Pune.</p>
            </div>

            <div className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-success/10 flex items-center justify-center mb-6 border border-brand-success/20">
                <Sparkles className="w-6 h-6 text-brand-success" />
              </div>
              <h3 className="text-lg font-bold text-brand-text mb-3">Advanced Tech Stack</h3>
              <p className="text-brand-muted text-sm leading-relaxed">Work with cutting edge tools in the Advanced Technology Center—Zero Trust systems, cloud sandboxes, and GenAI nodes.</p>
            </div>

            <div className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/20">
                <Heart className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-brand-text mb-3">Wellness & Health</h3>
              <p className="text-brand-muted text-sm leading-relaxed">Comprehensive medical insurance cover for employees and dependents, along with dedicated mental wellness support.</p>
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section id="openings" className="container mx-auto px-6 mb-24 max-w-5xl relative z-10 scroll-mt-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-heading font-bold text-brand-text mb-3">Current Job Openings</h2>
              <p className="text-brand-muted">Join our global expert consulting pool. Apply today.</p>
            </div>
            <div className="mt-4 md:mt-0 text-sm text-brand-muted font-medium">
              Showing <span className="text-brand-text font-bold">{openRoles.length}</span> positions
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {openRoles.map((role) => (
              <div 
                key={role.id} 
                className="glass rounded-2xl p-8 border-brand-text/5 hover:border-brand-accent-blue/30 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-accent-blue/10 text-brand-accent-blue">
                      {role.department}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-text/5 text-brand-muted flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {role.type}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-text/5 text-brand-muted flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {role.location}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-text mb-3">{role.title}</h3>
                  <p className="text-brand-muted text-sm max-w-3xl mb-4">{role.description}</p>
                  
                  {/* Expanded details (briefly) */}
                  <div className="text-xs text-brand-muted">
                    <strong>Experience:</strong> {role.experience}
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
                  <Button 
                    onClick={() => handleApplyClick(role)} 
                    className="w-full md:w-auto"
                  >
                    Apply Now <ChevronRight className="ml-1 w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Application Modal/Drawer Overlay */}
        {isApplying && selectedRole && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-brand-bg/60 backdrop-blur-md" 
              onClick={() => setIsApplying(false)}
            />
            
            {/* Drawer container */}
            <div className="relative w-full max-w-lg h-full bg-brand-primary border-l border-brand-text/10 shadow-2xl flex flex-col z-10 animate-slide-in-right">
              {/* Header */}
              <div className="p-6 border-b border-brand-text/10 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-brand-text">Apply for Position</h3>
                  <p className="text-brand-muted text-sm">{selectedRole.title}</p>
                </div>
                <button 
                  onClick={() => setIsApplying(false)}
                  className="p-2 rounded-full hover:bg-brand-text/5 text-brand-muted hover:text-brand-text transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {!formSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-brand-text mb-3">Job Requirements Summary</h4>
                      <ul className="space-y-2">
                        {selectedRole.requirements.map((req, idx) => (
                          <li key={idx} className="text-xs text-brand-muted flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent-blue mt-1.5 flex-shrink-0" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <hr className="border-brand-text/10" />

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-brand-text mb-2 flex items-center gap-1.5">
                          <User className="w-4 h-4 text-brand-accent-blue" /> Full Name
                        </label>
                        <input 
                          type="text" 
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. Balamurugan"
                          className="w-full px-4 py-3 rounded-xl border border-brand-text/15 bg-brand-secondary text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-accent-blue transition-colors text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-brand-text mb-2 flex items-center gap-1.5">
                          <Mail className="w-4 h-4 text-brand-accent-blue" /> Email Address
                        </label>
                        <input 
                          type="email" 
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-brand-text/15 bg-brand-secondary text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-accent-blue transition-colors text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-brand-text mb-2 flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-brand-accent-blue" /> Resume / Portfolio Link
                        </label>
                        <input 
                          type="url" 
                          name="portfolio"
                          required
                          value={formData.portfolio}
                          onChange={handleInputChange}
                          placeholder="https://linkedin.com/in/... or drive link"
                          className="w-full px-4 py-3 rounded-xl border border-brand-text/15 bg-brand-secondary text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-accent-blue transition-colors text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-brand-text mb-2">
                          Message to Hiring Team (Optional)
                        </label>
                        <textarea 
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us briefly why you would be a great fit..."
                          className="w-full px-4 py-3 rounded-xl border border-brand-text/15 bg-brand-secondary text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-accent-blue transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full justify-center py-4">
                      Submit Application <Send className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-brand-success/15 flex items-center justify-center mb-6 border border-brand-success/20">
                      <CheckCircle className="w-8 h-8 text-brand-success" />
                    </div>
                    <h3 className="text-2xl font-bold text-brand-text mb-3">Application Submitted!</h3>
                    <p className="text-brand-muted text-sm max-w-sm mb-8">
                      Thank you for applying. Our talent acquisition team will review your credentials and get back to you shortly.
                    </p>
                    <Button onClick={() => setIsApplying(false)} variant="secondary">
                      Close Window
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
