import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    alias: "User_88",
    comment: "Best content — worth every penny. The weekly drops are always high quality.",
    rating: 5,
    imageId: "testimonial1",
  },
  {
    alias: "FanForLife",
    comment: "So personal and real. It feels like a genuine connection, not just content.",
    rating: 5,
    imageId: "testimonial2",
  },
  {
    alias: "AlexP",
    comment: "Pure quality—intimate, real, and consistent. Love it!",
    rating: 5,
    imageId: "testimonial3",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl">What Fans Are Saying</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Real reviews from our valued members.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const image = PlaceHolderImages.find(img => img.id === testimonial.imageId);
            return (
              <Card key={index} className="flex flex-col items-center justify-center p-8 text-center bg-card">
                <Avatar className="w-20 h-20 mb-4">
                  {image && <AvatarImage src={image.imageUrl} alt={`Testimonial from ${testimonial.alias}`} data-ai-hint={image.imageHint} />}
                  <AvatarFallback>{testimonial.alias.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardContent className="p-0">
                  <div className="flex justify-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                    ))}
                    {[...Array(5 - testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/90 italic mb-4">&quot;{testimonial.comment}&quot;</p>
                  <p className="font-bold text-muted-foreground">- {testimonial.alias}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
