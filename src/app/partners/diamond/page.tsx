import { ComingSoonPage } from "@/components/ComingSoonPage";
import { Layers, Cloud, Network } from "lucide-react";

export default function DiamondPartnersPage() {
  return (
    <ComingSoonPage
      title="Diamond Partners"
      subtitle="Our highest-tier technology alliances — vendors with whom we maintain the deepest certifications, co-sell agreements, and joint go-to-market programs."
      accentColor="cyan"
      backHref="/partners"
      backLabel="Back to Partners"
      features={[
        { 
          title: "Microsoft", 
          description: "Deepest certifications across Azure, Security, and Modern Work solution areas.",
          icon: <Layers className="w-5 h-5" />
        },
        { 
          title: "AWS", 
          description: "Premier Consulting Partner with proven migration and managed services capabilities.",
          icon: <Cloud className="w-5 h-5" />
        },
        { 
          title: "Cisco", 
          description: "Gold-level networking and security partnership with certified engineers.",
          icon: <Network className="w-5 h-5" />
        },
      ]}
    />
  );
}
