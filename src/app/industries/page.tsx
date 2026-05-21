import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-center bg-brand-bg pt-32 pb-24 text-center px-6">
        <div className="w-20 h-20 rounded-full bg-brand-accent-cyan/10 flex items-center justify-center mb-8 border border-brand-accent-cyan/20">
          <div className="w-10 h-10 rounded-full bg-brand-accent-cyan/30 animate-pulse"></div>
        </div>
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6">Industries</h1>
        <p className="text-brand-muted text-lg max-w-2xl">
          We are currently crafting our domain-specific industry pages to showcase how we solve complex challenges across various verticals.
        </p>
      </main>
      <Footer />
    </>
  );
}
