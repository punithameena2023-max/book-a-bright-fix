import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/layout/page-hero";
import { ClosingCards } from "@/components/home/sections";
import { business } from "@/lib/business";
import { MessageCircle, Phone } from "lucide-react";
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
      "Local Service Questions, Aruppukottai",
      "Answers about booking water tankers, vehicles and tradespeople in Aruppukottai: quotes, cancellations and provider approval.",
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
      <PageTitle
        title="A few things you might be wondering."
        kicker="FREQUENTLY ASKED QUESTIONS"
        image="/images/tractor-trailer.jpg"
      />
      <section className="section">
        <div className="container-site faq-page">
          <div>
            <Accordion type="single" collapsible className="faq-cards">
              {faqs.map(([q, a], i) => (
                <AccordionItem value={String(i)} key={q}>
                  <AccordionTrigger className="text-left py-5 text-[17px] font-semibold">
                    {t(q)}
                  </AccordionTrigger>
                  <AccordionContent
                    forceMount
                    className="text-muted-foreground text-base leading-7"
                  >
                    {t(a)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <aside className="faq-aside sign-card">
            <img
              src="/images/qs-plumber.jpg"
              alt=""
              width={520}
              height={390}
              loading="lazy"
              style={{ objectPosition: "50% 8%" }}
            />
            <div>
              <h2>{t("Still have a question?")}</h2>
              <a className="btn btn-ink" href={business.phoneHref}>
                <Phone size={18} aria-hidden="true" />
                {business.phone}
              </a>
              <a
                className="btn"
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp
              </a>
              <Link to="/contact" className="text-link">
                {t("Talk to our team.")}
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <ClosingCards />
    </>
  );
}
