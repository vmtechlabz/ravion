import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-center bg-brand-bg pt-32 pb-24 text-center px-6">
        <div className="w-20 h-20 rounded-full bg-brand-success/10 flex items-center justify-center mb-8 border border-brand-success/20">
          <div className="w-10 h-10 rounded-full bg-brand-success/30 animate-pulse"></div>
        </div>
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6">Case Studies</h1>
        <p className="text-brand-muted text-lg max-w-2xl">
          We are compiling our best success stories. Check back soon to read how we've transformed ambitious enterprises.
        </p>
      </main>
      <Footer />
    </>
  );
}
