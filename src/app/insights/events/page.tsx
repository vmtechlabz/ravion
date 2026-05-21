import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InnerHero } from "@/components/layout/InnerHero";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg">
        <InnerHero
          title="Events & Webinars"
          subtitle="Join our live and on-demand events to learn from Ravion experts and industry leaders on the latest enterprise technology trends."
          backHref="/insights"
          backLabel="Back to Insights"
          accentColor="cyan"
          imageUrl="/contact_team_1778785909572.png"
        />
        
        <FeatureGrid
          title="Upcoming & Featured Events"
          columns={2}
          features={[
            { 
              title: "Enterprise Cloud Summit 2026", 
              description: "Join our annual flagship conference featuring keynote speakers from Azure, AWS, and GCP. Dive deep into multi-cloud strategies, cost optimization (FinOps), and the future of serverless computing. Includes hands-on technical labs.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
            { 
              title: "Generative AI in the Enterprise", 
              description: "A live, interactive webinar exploring practical, ROI-driven GenAI use cases for manufacturing, retail, and healthcare. Learn how to securely deploy large language models within your corporate firewall.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
            { 
              title: "Zero Trust Security Workshop", 
              description: "An intensive, half-day technical workshop for security architects. We'll guide you through implementing Zero Trust frameworks, identity-based segmentation, and deploying SASE architectures to protect hybrid workforces.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
            { 
              title: "Software Asset Management Masterclass", 
              description: "Expert-led training designed for IT procurement and CIOs. Discover proven strategies to negotiate enterprise agreements, audit your software landscape, and eliminate unused licensing costs.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
            { 
              title: "FinOps & Cloud Cost Clinic", 
              description: "Stop wasting cloud spend. This hands-on lab teaches engineering teams how to implement FinOps cultural practices, utilize native cost-management tools, and right-size infrastructure without impacting performance.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
            { 
              title: "Digital Transformation Leadership Forum", 
              description: "An exclusive, C-level roundtable discussion focused on overcoming the cultural and technical hurdles of legacy modernization. Network with peers and share strategies for driving agile adoption.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
            { 
              title: "Partner Tech Day: VMware & Cisco", 
              description: "An exclusive showcase of the latest infrastructure integrations. See live demonstrations of Cisco ACI and VMware NSX working together to automate data center networking and security policies.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
            { 
              title: "Post-Ignite Executive Briefing", 
              description: "Couldn't make it to Microsoft Ignite? Our senior architects distill the most critical announcements, breaking down what new Copilot features and Azure updates mean for your upcoming IT roadmap.",
              href: "#",
              icon: <Calendar className="w-6 h-6" />
            },
          ]}
        />

        {/* CTA */}
        <section className="container mx-auto px-6 pb-24">
          <div className="glass rounded-3xl p-12 text-center border-brand-text/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent-blue/5 to-brand-accent-cyan/5" />
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Host a Private Workshop
            </h2>
            <p className="text-brand-muted mb-8 relative z-10 max-w-2xl mx-auto">
              Want a tailored session for your organization? We offer dedicated workshops on cloud architecture, security, and AI readiness.
            </p>
            <Link href="/contact">
              <Button size="lg" className="relative z-10">
                Request Workshop <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
