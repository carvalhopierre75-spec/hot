"use client";

import React from 'react';
import { AgeGate } from "@/components/landing/age-gate";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Tease } from "@/components/landing/tease";
import { Pricing } from "@/components/landing/pricing";
import { Testimonials } from "@/components/landing/testimonials";
import { PreviewCarousel } from "@/components/landing/preview-carousel";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      {isClient && <AgeGate />}
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Tease />
          <PreviewCarousel />
          <Pricing />
          <Testimonials />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  );
}
