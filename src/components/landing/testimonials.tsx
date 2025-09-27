import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    alias: "Ricardo S.",
    comment: "The quality of the content is impressive. It definitely exceeded my expectations. Recommended.",
    rating: 5,
    imageId: "testimonial1",
  },
  {
    alias: "Jorge M.",
    comment: "I've been a member for months and the consistency is fantastic. The exclusive access is well worth it.",
    rating: 5,
    imageId: "testimonial2",
  },
  {
    alias: "Carlos F.",
    comment: "Finally a service that delivers what it promises. First-class content and total discretion. Excellent!",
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
