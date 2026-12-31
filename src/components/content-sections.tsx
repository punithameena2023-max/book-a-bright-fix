import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs, tips, trustPoints } from "@/lib/content";
import { useT } from "@/lib/i18n";

export function TrustSection() {
  const t = useT();
  return (
    <section className="section trust">
      <div className="container-site">
        <div className="section-heading">
          <div>
            <h2>{t("What happens to your booking")}</h2>
          </div>
        </div>
        <ul className="trust-grid">
          {trustPoints.map((point) => (
            <li key={point.title}>
              <h3>{t(point.title)}</h3>
              <p>{t(point.text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GuideList() {
  const t = useT();
  return (
    <ul className="guide-list">
      {tips.map((tip) => (
        <li key={tip.slug}>
          <Link to="/tips/$slug" params={{ slug: tip.slug }} className="guide-row">
            <span>
              <h3>{t(tip.title)}</h3>
              <p>{t(tip.summary)}</p>
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function FaqSection() {
  const t = useT();
  return (
    <section className="section">
      <div className="container-site faq-split">
        <div>
          <h2>{t("Questions people ask")}</h2>
          <p>
            {t("Can't find your answer?")}{" "}
            <Link to="/contact" className="text-link">
              {t("Talk to our team.")}
            </Link>
          </p>
          <Link to="/faq" className="text-link mt-4 inline-block">
            {t("All questions")}
          </Link>
        </div>
        <Accordion type="single" collapsible className="border-t border-foreground">
          {faqs.slice(0, 5).map(([question, answer]) => (
            <AccordionItem value={question} key={question}>
              <AccordionTrigger className="py-5 text-[17px] font-semibold">
                {t(question)}
              </AccordionTrigger>
              <AccordionContent
                forceMount
                className="max-w-[60ch] text-base leading-7 text-muted-foreground"
              >
                {t(answer)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
