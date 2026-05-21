import { ComingSoonPage } from "@/components/ComingSoonPage";
import { CheckCircle2, Award, Crown, Sparkles, Gem } from "lucide-react";

export default function PartnerTiersPage() {
  return (
    <ComingSoonPage
      title="Partner Tiers & Programs"
      subtitle="Our structured partner ecosystem is built on expertise, investment, and shared customer success — from authorized resellers to elite diamond alliances."
      accentColor="success"
      backHref="/partners"
      backLabel="Back to Partners"
      features={[
        { 
          title: "Authorized", 
          description: "Entry-level partnership for reselling and referral of Ravion-approved solutions.",
          icon: <CheckCircle2 className="w-5 h-5" />
        },
        { 
          title: "Silver", 
          description: "Demonstrated technical and sales capabilities with co-marketing benefits.",
          icon: <Award className="w-5 h-5" />
        },
        { 
          title: "Gold", 
          description: "Deep specialization, joint business planning, and dedicated partner support.",
          icon: <Crown className="w-5 h-5" />
        },
        { 
          title: "Platinum", 
          description: "Strategic alignment with co-development programs and executive sponsorship.",
          icon: <Sparkles className="w-5 h-5" />
        },
        { 
          title: "Diamond", 
          description: "Elite partnership with joint go-to-market, co-investment, and revenue sharing.",
          icon: <Gem className="w-5 h-5" />
        },
      ]}
    />
  );
}
