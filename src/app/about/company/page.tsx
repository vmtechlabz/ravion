import { ComingSoonPage } from "@/components/ComingSoonPage";

export default function CompanyPage() {
  return (
    <ComingSoonPage
      title="Our Company"
      subtitle="Ravion IT Consulting Pvt Ltd is a premier technology services firm delivering enterprise-grade cloud, security, and AI solutions to ambitious organizations across India and beyond."
      accentColor="blue"
      backHref="/about"
      backLabel="Back to About"
      features={[
        { title: "Who We Are", description: "A team of 200+ certified technology consultants, architects, and engineers." },
        { title: "What We Do", description: "We plan, build, and manage mission-critical IT infrastructure for enterprises." },
        { title: "How We Work", description: "Agile delivery methodology with outcome-driven engagement models." },
        { title: "Certifications", description: "ISO 27001, Microsoft Gold, AWS Partner, Cisco Certified Partner." },
        { title: "Clients", description: "Trusted by leading enterprises in manufacturing, healthcare, finance, and retail." },
        { title: "Locations", description: "Offices across key cities in India with remote delivery capabilities worldwide." },
      ]}
    />
  );
}
