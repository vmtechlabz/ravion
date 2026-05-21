"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center text-center px-6">
      <div className="w-24 h-24 rounded-full bg-brand-accent-blue/10 flex items-center justify-center mb-8 border border-brand-accent-blue/20">
        <span className="text-4xl font-heading font-bold text-brand-accent-blue">404</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-text mb-4">Page Not Found</h1>
      <p className="text-brand-muted text-lg max-w-lg mb-10">
        The page you are looking for doesn't exist or is still under construction.
      </p>
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button size="lg">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </Button>
        </Link>
        <Link href="/solutions">
          <Button size="lg" variant="outline">
            Explore Solutions
          </Button>
        </Link>
      </div>
    </div>
  );
}
