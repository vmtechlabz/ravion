import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InnerHero } from "@/components/layout/InnerHero";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PartnersPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg">
        <InnerHero
          title="Technology Partners"
          subtitle="We work with the world's leading technology vendors to deliver best-in-class enterprise solutions."
          backHref="/"
          backLabel="Back to Home"
          accentColor="blue"
          imageUrl="/architecture_realistic_1779130260935.png"
        />
        
        <FeatureGrid
          title="Our Strategic Alliances"
          description="Leveraging industry-leading platforms to drive your digital transformation journey."
          columns={3}
          features={[
            { 
              title: "Microsoft Gold Partner", 
              description: "As a premier Microsoft Gold Partner, we hold certified competencies in Cloud Platform, Security, and Modern Workplace. We deliver seamless Azure migrations, Microsoft 365 enterprise rollouts, and custom Dynamics 365 implementations tailored to your business processes.", 
              href: "/partners/diamond" 
            },
            { 
              title: "AWS Partner Network (Advanced)", 
              description: "Our AWS certified architects specialize in cloud-native infrastructure, serverless computing, and database modernization. We help organizations build resilient, highly scalable cloud architectures while optimizing costs through the AWS Well-Architected Framework.", 
              href: "/partners/diamond" 
            },
            { 
              title: "Google Cloud Premier Partner", 
              description: "Unlocking the power of data through Google Cloud Platform. Our expertise spans BigQuery analytics, Kubernetes orchestration (GKE), and machine learning APIs, enabling predictive insights and high-performance computing.", 
              href: "/partners/diamond" 
            },
            { 
              title: "Cisco Gold Integrator", 
              description: "Building the backbone of modern enterprise connectivity. We deploy next-generation Cisco SD-WAN architectures, robust network security protocols, and advanced Webex collaboration ecosystems for the hybrid workforce.", 
              href: "/partners/tiers" 
            },
            { 
              title: "VMware Principal Partner", 
              description: "Driving hybrid cloud strategies with VMware vSphere, NSX, and Tanzu. We orchestrate seamless virtualized environments, ensuring disaster recovery, business continuity, and frictionless containerization.", 
              href: "/partners/tiers" 
            },
            { 
              title: "Palo Alto Networks", 
              description: "Securing the enterprise perimeter with Palo Alto's Prisma Cloud and Strata platforms. We design Zero Trust architectures that protect your data across endpoints, clouds, and corporate networks against advanced zero-day threats.", 
              href: "/partners/tiers" 
            },
            { 
              title: "ServiceNow Elite Partner", 
              description: "Streamlining IT Service Management (ITSM) and enterprise operations. We implement automated ServiceNow workflows that eliminate bottlenecks, enhance employee experience, and reduce operational overhead.", 
              href: "/partners/tiers" 
            },
            { 
              title: "Snowflake Services Partner", 
              description: "Modernizing data architecture with Snowflake's Data Cloud. We build scalable data lakes and warehousing solutions that break down silos, enabling real-time analytics and secure data sharing across your organization.", 
              href: "/partners/tiers" 
            },
            { 
              title: "CrowdStrike Solution Provider", 
              description: "Next-generation endpoint protection utilizing AI-driven threat intelligence. Our CrowdStrike implementations provide 24/7 proactive threat hunting and automated remediation to stop breaches before they occur.", 
              href: "/partners/tiers" 
            },
          ]}
        />

        {/* CTA */}
        <section className="container mx-auto px-6 pb-24">
          <div className="glass rounded-3xl p-12 text-center border-brand-text/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent-blue/5 to-brand-accent-cyan/5" />
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Become a Partner
            </h2>
            <p className="text-brand-muted mb-8 relative z-10 max-w-2xl mx-auto">
              Are you an innovative technology vendor looking to expand your reach? Join our partner ecosystem and deliver transformative solutions together.
            </p>
            <Link href="/contact">
              <Button size="lg" className="relative z-10">
                Partner with us <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
