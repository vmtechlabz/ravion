import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ReactNode } from "react";

interface ComingSoonPageProps {
  title: string;
  subtitle: string;
  accentColor?: "blue" | "cyan" | "success";
  backHref?: string;
  backLabel?: string;
  features?: { title: string; description: string; icon?: ReactNode }[];
}

// Map accents to static Tailwind v4 classes
const accentClasses = {
  cyan: {
    bg: "bg-brand-accent-cyan/10",
    border: "border-brand-accent-cyan/20",
    dot: "bg-brand-accent-cyan/60",
    text: "text-brand-accent-cyan",
    glow: "bg-brand-accent-cyan/10",
  },
  success: {
    bg: "bg-brand-success/10",
    border: "border-brand-success/20",
    dot: "bg-brand-success/60",
    text: "text-brand-success",
    glow: "bg-brand-success/10",
  },
  blue: {
    bg: "bg-brand-accent-blue/10",
    border: "border-brand-accent-blue/20",
    dot: "bg-brand-accent-blue/60",
    text: "text-brand-accent-blue",
    glow: "bg-brand-accent-blue/10",
  },
};

export function ComingSoonPage({
  title,
  subtitle,
  accentColor = "blue",
  backHref = "/",
  backLabel = "Back to Home",
  features = [],
}: ComingSoonPageProps) {
  const activeAccent = accentClasses[accentColor] || accentClasses.blue;

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-brand-bg">
        {/* Header */}
        <div className="pt-40 pb-20 text-center px-6 relative">
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] ${activeAccent.glow} rounded-[100%] blur-[120px] pointer-events-none`}
          />
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-text transition-colors mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            {backLabel}
          </Link>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-text mb-6 relative z-10">
            {title}
          </h1>
          <p className="text-brand-muted text-xl max-w-2xl mx-auto relative z-10">{subtitle}</p>
        </div>

        {/* Features grid if provided */}
        {features.length > 0 && (
          <div className="container mx-auto px-6 pb-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <div key={i} className="glass rounded-2xl p-8 border-brand-text/5 hover:-translate-y-1 transition-transform duration-300">
                  <div className={`w-10 h-10 rounded-xl ${activeAccent.bg} flex items-center justify-center mb-5 border ${activeAccent.border}`}>
                    {f.icon ? (
                      <div className={activeAccent.text}>{f.icon}</div>
                    ) : (
                      <div className={`w-4 h-4 rounded-full ${activeAccent.dot}`} />
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-brand-text mb-2">{f.title}</h3>
                  <p className="text-brand-muted text-sm">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="container mx-auto px-6 pb-24">
          <div className="glass rounded-3xl p-12 text-center border-brand-text/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent-blue/5 to-brand-accent-cyan/5" />
            <h2 className="text-3xl font-heading font-bold text-brand-text mb-4 relative z-10">
              Have questions?
            </h2>
            <p className="text-brand-muted mb-8 relative z-10">
              Our team is ready to help you navigate your journey.
            </p>
            <Link href="/">
              <Button size="lg" className="relative z-10">
                Talk to an Expert <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
