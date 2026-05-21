import { ComingSoonPage } from "@/components/ComingSoonPage";
import { FileText, Briefcase, BarChart4, BookOpen, Image, Video } from "lucide-react";

export default function ResourceCenterPage() {
  return (
    <ComingSoonPage
      title="Resource Center"
      subtitle="Explore our curated library of whitepapers, solution briefs, data sheets, and technical guides to accelerate your digital transformation journey."
      accentColor="blue"
      backHref="/insights"
      backLabel="Back to Insights"
      features={[
        { 
          title: "Whitepapers", 
          description: "In-depth research and analysis on enterprise technology trends and strategic priorities.",
          icon: <FileText className="w-5 h-5" />
        },
        { 
          title: "Solution Briefs", 
          description: "Concise overviews of our key service offerings and how they solve specific business challenges.",
          icon: <Briefcase className="w-5 h-5" />
        },
        { 
          title: "Data Sheets", 
          description: "Technical specifications and feature breakdowns for our managed and professional services.",
          icon: <BarChart4 className="w-5 h-5" />
        },
        { 
          title: "E-Books", 
          description: "Comprehensive guides covering cloud migration, AI adoption, and security best practices.",
          icon: <BookOpen className="w-5 h-5" />
        },
        { 
          title: "Infographics", 
          description: "Visual representations of complex technology concepts and market data.",
          icon: <Image className="w-5 h-5" />
        },
        { 
          title: "Webinar Recordings", 
          description: "On-demand access to our expert-led technology sessions and product deep-dives.",
          icon: <Video className="w-5 h-5" />
        },
      ]}
    />
  );
}
