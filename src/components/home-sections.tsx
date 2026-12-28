import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { business } from "@/lib/business";
import { faqs, tips, trustPoints, workPhotos } from "@/lib/content";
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

export function ShowcaseSection() {
  const t = useT();
  return (
    <section className="section">
      <div className="container-site">
        <div className="section-heading">
          <div>
            <h2>{t("What we arrange")}</h2>
            <p>{t("Illustrative photos. Pick one to see the options.")}</p>
          </div>
        </div>
        <ul className="showcase">
          {workPhotos.map((photo) => (
            <li key={photo.slug}>
              <Link to="/services/$category" params={{ category: photo.slug }} className="showcase-tile">
                <img src={photo.src} alt="" width={1040} height={585} loading="lazy" decoding="async" />
                <span>
                  {t(photo.title)}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Stands in for testimonials until real ones are added in business.ts. */
export function FeedbackSection() {
  const t = useT();
  if (business.testimonials.length) return null;
  return (
    <section className="section">
      <div className="container-site">
        <div className="feedback-band">
          <div>
            <h2>{t("Used Quick Service? Tell us how it went.")}</h2>
            <p>
              {t("We are new. Your message goes straight to our team and helps us fix what did not work.")}
            </p>
          </div>
          <Button asChild size="lg" className="h-12 shrink-0 px-6 text-base">
            <a
              href={`${business.whatsappUrl}?text=${encodeURIComponent("My feedback about Quick Service: ")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              {t("Send feedback on WhatsApp")}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function GuidesSection() {
  const t = useT();
  const [first] = tips;
  if (!first) return null;
  return (
    <section className="section band-alt">
      <div className="container-site guides-split">
        <div className="guides-lead">
          <h2>{t("Good to know before you book")}</h2>
          <p>{t("Short guides for the things people ask us about most.")}</p>
          <img src={first.image} alt="" width={1040} height={585} loading="lazy" decoding="async" />
        </div>
        <div>
          <GuideList />
          <Link to="/tips" className="text-link mt-6 inline-block">
            {t("All guides")}
            <ArrowRight className="ml-1.5 inline size-4" aria-hidden="true" />
          </Link>
        </div>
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
              <AccordionContent className="max-w-[60ch] text-base leading-7 text-muted-foreground">
                {t(answer)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function AreaSection() {
  const t = useT();
  const query = business.address || `${business.locality}, ${business.region}`;
  return (
    <section className="section band-alt">
      <div className="container-site area-split">
        <div>
          <h2>{t("Where we work")}</h2>
          <p>
            {t(
              "We are starting in Aruppukkottai town. If you are a little way outside, call and we will tell you honestly whether we can reach you.",
            )}
          </p>
          {business.serviceAreas.length > 0 && (
            <ul className="area-chips">
              {business.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          )}
          <Button asChild variant="outline" size="lg" className="mt-7 h-12 px-6 text-base">
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" />
              {t("Call to check your area")}
            </a>
          </Button>
        </div>
        <iframe
          title={t("Map of Aruppukkottai")}
          className="area-map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
        />
      </div>
    </section>
  );
}
