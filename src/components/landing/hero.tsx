import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <section className="relative h-[calc(100vh-3.5rem)] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <div className="container flex flex-col items-center">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl">
            She&apos;s Waiting
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/80 md:text-xl">
            Exclusive clips, intimate moments, and behind-the-scenes access — curated for true fans.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }} className="font-bold" asChild>
              <Link href="#pricing">Unlock Her World</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-accent text-accent backdrop-blur-sm" asChild>
              <Link href="#previews">Preview Clips</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
