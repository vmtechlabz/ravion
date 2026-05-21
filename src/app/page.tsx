import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Metrics } from "@/components/home/Metrics";
import { SolutionsBento } from "@/components/home/SolutionsBento";
import { WhyRavion } from "@/components/home/WhyRavion";
import { Industries } from "@/components/home/Industries";
import { CaseStudies } from "@/components/home/CaseStudies";
import { TechPartners } from "@/components/home/TechPartners";
import { Insights } from "@/components/home/Insights";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col overflow-hidden bg-brand-bg">
        <Hero />
        <Metrics />
        <SolutionsBento />
        <WhyRavion />
        <Industries />
        <CaseStudies />
        <TechPartners />
        <Insights />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
