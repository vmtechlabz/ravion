import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const industriesData: Record<string, any> = {
  "manufacturing": {
    title: "Manufacturing",
    subtitle: "Drive Industry 4.0 transformation with smart factory solutions and supply chain visibility.",
    challenges: ["Supply chain disruptions", "Legacy equipment integration", "Quality control automation"],
    solutions: ["IoT sensor networks", "Predictive maintenance algorithms", "Cloud-based ERP systems"]
  },
  "retail": {
    title: "Retail & Distribution",
    subtitle: "Deliver omnichannel experiences and optimize inventory with AI-driven insights.",
    challenges: ["Shifting consumer behavior", "Inventory management", "Data silos"],
    solutions: ["Customer data platforms", "Demand forecasting models", "Unified commerce architecture"]
  },
  "healthcare": {
    title: "Healthcare",
    subtitle: "Improve patient outcomes while ensuring strict compliance and data security.",
    challenges: ["HIPAA compliance", "Interoperability of EHR systems", "Telehealth scalability"],
    solutions: ["Secure cloud infrastructure", "AI-assisted diagnostics", "Patient portal modernization"]
  },
  "finance": {
    title: "Financial Services",
    subtitle: "Modernize core banking and accelerate digital innovation in a highly regulated environment.",
    challenges: ["Fraud detection", "Regulatory reporting", "Legacy system agility"],
    solutions: ["Zero-trust security frameworks", "Blockchain integration", "Real-time analytics dashboards"]
  },
  "logistics": {
    title: "Logistics & Supply Chain",
    subtitle: "Enhance operational efficiency and visibility across global distribution networks.",
    challenges: ["Route optimization", "Real-time tracking", "Warehouse automation"],
    solutions: ["Fleet management IoT", "AI-driven route planning", "Cloud-based warehouse systems"]
  },
  "professional-services": {
    title: "Professional Services",
    subtitle: "Empower your workforce with secure, collaborative tools and streamlined operations.",
    challenges: ["Remote collaboration", "Resource utilization", "Client data protection"],
    solutions: ["Digital workplace suites", "Automated billing systems", "Secure document management"]
  }
};

export default async function IndustryDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const data = industriesData[slug];

  if (!data) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen flex-col items-center justify-center bg-brand-bg pt-32 pb-24 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6">Industry Not Found</h1>
          <p className="text-brand-muted text-lg max-w-2xl">
            We couldn't find the industry profile you're looking for.
          </p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg pt-32 pb-24">
        {/* Header Section */}
        <div className="container mx-auto px-6 mb-20 text-center max-w-4xl relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-accent-cyan/10 rounded-[100%] blur-[100px] pointer-events-none"></div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6 relative z-10">
            {data.title} IT Solutions
          </h1>
          <p className="text-brand-muted text-xl relative z-10">
            {data.subtitle}
          </p>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-6 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Challenges */}
            <div className="glass rounded-3xl p-10 border-brand-text/5">
              <h3 className="text-2xl font-bold text-brand-text mb-6">Industry Challenges</h3>
              <ul className="space-y-6">
                {data.challenges.map((challenge: string, index: number) => (
                  <li key={index} className="flex gap-4 items-start">
                    <div className="mt-1 w-6 h-6 rounded-full bg-brand-primary border border-brand-text/10 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    </div>
                    <span className="text-brand-muted text-lg">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div className="glass rounded-3xl p-10 border-brand-text/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent-cyan/10 blur-[60px] pointer-events-none"></div>
              <h3 className="text-2xl font-bold text-brand-text mb-6 relative z-10">How Ravion Solves Them</h3>
              <ul className="space-y-6 relative z-10">
                {data.solutions.map((solution: string, index: number) => (
                  <li key={index} className="flex gap-4 items-start">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-brand-accent-cyan" />
                    </div>
                    <span className="text-brand-text text-lg font-medium">{solution}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto px-6">
          <div className="bg-brand-primary rounded-3xl p-12 text-center border border-brand-text/10 relative overflow-hidden">
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Transform your {data.title} operations today
            </h2>
            <p className="text-brand-muted mb-8 relative z-10">
              Discover how our domain expertise can give your organization a competitive edge.
            </p>
            <Button size="lg" className="relative z-10">
              Discuss Your Project <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
