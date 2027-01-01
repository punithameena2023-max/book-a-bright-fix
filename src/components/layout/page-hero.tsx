import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { useLanguage, useT } from "@/lib/i18n";
import { ta } from "@/lib/ta";

const SPRING = { type: "spring", stiffness: 120, damping: 16 } as const;

export type Crumb = { to: "/services" | "/tips"; label: string };

/**
 * The top of every inner page: one painted box holding the photograph and, in
 * the colours of the town's station board, the page's name in Tamil and English.
 */
export function PageTitle({
  title,
  description,
  kicker = "Quick Service",
  image,
  alt = "",
  focus,
  crumb,
  compact = false,
}: {
  title: string;
  description?: string;
  kicker?: string;
  image?: string;
  alt?: string | undefined;
  /** which part of a tall photograph to keep, as a CSS object-position */
  focus?: string;
  crumb?: Crumb;
  compact?: boolean;
}) {
  const t = useT();
  const { lang } = useLanguage();
  // the board's second language: whichever one the reader is not using
  const other = lang === "ta" ? kicker : ta[kicker];

  return (
    <section className="page-hero tiles" data-compact={compact}>
      <div className="container-site page-hero-grid">
        <div className="page-card" data-photo={Boolean(image)}>
          {/* Entrances only move things: nothing is hidden before the script runs. */}
          <motion.div
            className="page-board"
            initial={{ y: -24 }}
            animate={{ y: 0 }}
            transition={SPRING}
          >
            {crumb && (
              <nav aria-label="Breadcrumb" className="page-crumb">
                {crumb.to === "/services" ? (
                  <Link to="/services" search={{ q: "" }}>
                    {t(crumb.label)}
                  </Link>
                ) : (
                  <Link to="/tips">{t(crumb.label)}</Link>
                )}
              </nav>
            )}
            {other && (
              <p className="page-board-other" lang={lang === "ta" ? "en" : "ta"}>
                {other}
              </p>
            )}
            <h1>{t(title)}</h1>
            {description && <p className="page-board-lede">{t(description)}</p>}
          </motion.div>

          {image && (
            <figure className="page-poster">
              <img
                src={image}
                alt={t(alt)}
                width={1040}
                height={650}
                fetchPriority="high"
                style={{ objectPosition: focus }}
              />
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

/** The phone number set large, for people who would rather ring than type. */
export function CallBand({ text }: { text: string }) {
  const t = useT();
  return (
    <div className="call-band">
      <p>{t(text)}</p>
      <a className="call-band-number" href={business.phoneHref}>
        <Phone size={26} aria-hidden="true" />
        {business.phone}
      </a>
      <a className="btn" href={business.whatsappUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
