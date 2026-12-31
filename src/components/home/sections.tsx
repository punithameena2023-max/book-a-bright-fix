import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarClock,
  ListChecks,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { business } from "@/lib/business";
import { tips, trustPoints } from "@/lib/content";
import { useT } from "@/lib/i18n";

const STEPS = [
  {
    Icon: ListChecks,
    title: "Choose what you need",
    text: "Pick a service and, where it applies, the size or vehicle you want.",
  },
  {
    Icon: CalendarClock,
    title: "Say where and when",
    text: "Add the address, the date and any details a provider should know.",
  },
  {
    Icon: UserCheck,
    title: "We confirm it",
    text: "Our team reviews the request and assigns an approved local provider.",
  },
];

/** The three steps and what the team does behind them, in one dark band. */
export function BookingFlow() {
  const t = useT();
  return (
    <section className="flow">
      <div className="container-site">
        <div className="block-head">
          <h2>{t("How a booking works")}</h2>
          <p>{t("Three steps, and you can follow the request from your account.")}</p>
          <Link to="/how-it-works" className="pill-link">
            {t("How It Works")}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <ol className="flow-steps">
          {STEPS.map(({ Icon, title, text }, index) => (
            <li key={title}>
              <div className="flow-top">
                <span className="flow-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span className="flow-number" aria-hidden="true">
                  {index + 1}
                </span>
              </div>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </li>
          ))}
        </ol>

        <ul className="flow-trust">
          {trustPoints.map((point) => (
            <li key={point.title}>
              <ShieldCheck size={20} aria-hidden="true" />
              <div>
                <h3>{t(point.title)}</h3>
                <p>{t(point.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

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
          {tips.map((tip) => (
            <li key={tip.slug}>
              <Link to="/tips/$slug" params={{ slug: tip.slug }}>
                <img src={tip.image} alt="" width={520} height={325} loading="lazy" />
                <h3>{t(tip.title)}</h3>
                <p>{t(tip.summary)}</p>
                <span>
                  {t("Read guide")}
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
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
        <div className="closing-provider">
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
        </div>
        {!business.testimonials.length && (
          <div className="closing-feedback">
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
          </div>
        )}
      </div>
    </section>
  );
}
