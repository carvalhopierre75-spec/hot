import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const plans = [
  {
    title: "Weekly Pass",
    price: "£6.99",
    period: "/ week",
    benefits: ["Exclusive weekly clips", "Cancel anytime", "Basic gallery access", "7-day money-back guarantee"],
    cta: "Start Weekly",
    recommended: false,
  },
  {
    title: "Monthly Access",
    price: "£15",
    period: "/ month",
    benefits: ["Everything in Weekly", "Members-only chat & updates", "High-res galleries", "7-day money-back guarantee"],
    cta: "Start Monthly",
    recommended: true,
  },
  {
    title: "Yearly VIP",
    price: "£30",
    period: "/ year",
    benefits: ["Everything in Monthly", "Behind-the-scenes content", "Personalized messages", "7-day money-back guarantee"],
    cta: "Go Annual & Save",
    recommended: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-background/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl">Choose Your Access</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Unlock the experience that's right for you. More content, more connection.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.title} className={cn("flex flex-col", plan.recommended && "border-2 border-accent shadow-accent/20 shadow-lg")}>
              {plan.recommended && (
                <Badge variant="default" className="absolute -top-3 right-4" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                  Recommended
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{plan.title}</CardTitle>
                <CardDescription className="flex items-baseline">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-accent" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full font-bold" 
                  size="lg" 
                  style={{
                    backgroundColor: plan.recommended ? 'hsl(var(--accent))' : 'hsl(var(--primary))',
                    color: plan.recommended ? 'hsl(var(--accent-foreground))' : 'hsl(var(--primary-foreground))',
                  }}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          All plans include a 7-day money-back guarantee, auto-renew, and can be canceled anytime. Secure checkout.
        </p>
      </div>
    </section>
  );
}
