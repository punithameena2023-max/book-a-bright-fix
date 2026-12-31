import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { business } from "@/lib/business";
import { tips } from "@/lib/content";
import { useT } from "@/lib/i18n";
import { Reveal } from "@/components/motion";

export function GuideCards() {
  const t = useT();
  if (!tips.length) return null;
  return (
    <section className="home-block">
      <div className="container-site">
        <div className="block-head">
          <h2>{t("Good to know before you book")}</h2>
          <p>{t("Short guides for the things people ask us about most.")}</p>
          <Link to="/tips" className="pill-link">
            {t("All guides")}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="guide-cards">
          {tips.map((tip, index) => (
            <li key={tip.slug}>
              <Reveal className="h-full" delay={index * 0.08}>
                <Link to="/tips/$slug" params={{ slug: tip.slug }}>
                  <img src={tip.image} alt="" width={520} height={325} loading="lazy" />
                  <h3>{t(tip.title)}</h3>
                  <p>{t(tip.summary)}</p>
                  <span>
                    {t("Read guide")}
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Provider sign-up, plus a feedback card until real testimonials exist. */
export function ClosingCards() {
  const t = useT();
  return (
    <section className="home-block">
      <div className="container-site closing" data-single={business.testimonials.length > 0}>
        <Reveal className="closing-provider">
          <h2>{t("Run a local service? Get listed.")}</h2>
          <p>
            {t(
              "We are onboarding our first providers in Aruppukkottai. Apply, and our team will review your details before you take any jobs.",
            )}
          </p>
          <Link to="/provider" className="closing-button">
            {t("Apply as a provider")}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
        {!business.testimonials.length && (
          <Reveal className="closing-feedback" delay={0.1}>
            <h2>{t("Used Quick Service? Tell us how it went.")}</h2>
            <p>
              {t(
                "We are new. Your message goes straight to our team and helps us fix what did not work.",
              )}
            </p>
            <a
              className="closing-button"
              href={`${business.whatsappUrl}?text=${encodeURIComponent("My feedback about Quick Service: ")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {t("Send feedback on WhatsApp")}
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
