import { Gem, Gift, Eye, ShieldCheck } from "lucide-react";
import React from "react";

const features = [
  {
    icon: Gem,
    text: "Daily exclusive drops you won’t find anywhere else.",
    ariaLabel: "Exclusive Content"
  },
  {
    icon: Gift,
    text: "Personalized messages and private stories from the model.",
    ariaLabel: "Personalized Content"
  },
  {
    icon: Eye,
    text: "High-resolution intimate galleries & behind-the-scenes.",
    ariaLabel: "High Resolution Galleries"
  },
  {
    icon: ShieldCheck,
    text: "Safe, private billing and anonymous viewing options.",
    ariaLabel: "Safe and Private"
  },
];

export function Tease() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4" aria-label={feature.ariaLabel}>
              <feature.icon className="mt-1 h-6 w-6 flex-shrink-0 text-accent" aria-hidden="true" />
              <p className="text-lg text-foreground/80">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
