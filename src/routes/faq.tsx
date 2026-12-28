import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/marketplace";
import { pageHead } from "@/lib/catalog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/content";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageHead(
      "Frequently Asked Questions",
      "Answers about Quick Service bookings, provider approval, service locations and customer accounts.",
      undefined,
      "/faq",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        }),
      },
    ],
  }),
  component: FAQ,
});
function FAQ() {
  const t = useT();
  return (
    <>
      <PageTitle title="A few things you might be wondering." kicker="FREQUENTLY ASKED QUESTIONS" />
      <div className="container-site max-w-3xl py-12">
        <Accordion type="single" collapsible>
          {faqs.map(([q, a], i) => (
            <AccordionItem value={String(i)} key={q}>
              <AccordionTrigger className="text-left py-6 font-semibold">{t(q)}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-7">{t(a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-sm text-muted-foreground">
          {t("Still have a question?")}{" "}
          <Link to="/contact" className="text-primary underline">
            {t("Talk to our team.")}
          </Link>
        </p>
      </div>
    </>
  );
}
