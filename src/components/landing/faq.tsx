import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  {
    id: "faq-1",
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel your subscription at any time with no hidden fees. You will retain access until the end of your billing period."
  },
  {
    id: "faq-2",
    question: "How fast is activation?",
    answer: "Activation is instant. You will get immediate access after subscribing."
  },
  {
    id: "faq-3",
    question: "Is my payment secure?",
    answer: "Yes, all payments are encrypted and handled with secure processing."
  }
];

export function Faq() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container px-0">
        <div className="text-center mb-12 px-4">
          <h2 className="font-headline text-4xl md:text-5xl">Frequently Asked Questions</h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border-x-0">
              <AccordionTrigger className="text-lg font-bold hover:no-underline px-4">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground px-4">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
