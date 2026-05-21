import { ComingSoonPage } from "@/components/ComingSoonPage";
import { Cloud, TrendingUp, ShieldCheck, Activity, Package, Binary } from "lucide-react";

export default function InsightsCaseStudiesPage() {
  return (
    <ComingSoonPage
      title="Case Studies"
      subtitle="Real-world results from real enterprise clients. Explore how Ravion has transformed operations, reduced costs, and accelerated growth for ambitious organizations."
      accentColor="success"
      backHref="/insights"
      backLabel="Back to Insights"
      features={[
        { 
          title: "Cloud Migration — Manufacturing", 
          description: "Migrated 300+ workloads to Azure, reducing infrastructure costs by 40% for a leading manufacturer.",
          icon: <Cloud className="w-5 h-5" />
        },
        { 
          title: "AI Analytics — Retail", 
          description: "Deployed ML-driven demand forecasting, cutting overstock by 25% across 50+ retail locations.",
          icon: <TrendingUp className="w-5 h-5" />
        },
        { 
          title: "Zero Trust — Financial Services", 
          description: "Implemented a full zero trust architecture for a regulated financial firm, achieving ISO 27001 compliance.",
          icon: <ShieldCheck className="w-5 h-5" />
        },
        { 
          title: "M365 Rollout — Healthcare", 
          description: "Deployed Microsoft 365 to 5,000 healthcare workers with seamless HIPAA-compliant security controls.",
          icon: <Activity className="w-5 h-5" />
        },
        { 
          title: "SAM Program — Logistics", 
          description: "Recovered $2M in unused software licenses and built an ongoing compliance governance program.",
          icon: <Package className="w-5 h-5" />
        },
        { 
          title: "ATC Cyber Range — Enterprise", 
          description: "Ran a full-scale cyber attack simulation, identifying 14 critical vulnerabilities before production exposure.",
          icon: <Binary className="w-5 h-5" />
        },
      ]}
    />
  );
}
