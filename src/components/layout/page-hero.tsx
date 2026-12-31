import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { useLanguage, useT } from "@/lib/i18n";
import { ta } from "@/lib/ta";

const SPRING = { type: "spring", stiffness: 120, damping: 16 } as const;

export type Crumb = { to: "/services" | "/tips"; label: string };

/**
 * The top of every inner page: a board like the one at the town's railway
 * station, naming the page in Tamil and English, with a photograph beside it.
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
      <div className="container-site page-hero-grid" data-photo={Boolean(image)}>
        {/* Entrances only move things: nothing is hidden before the script runs. */}
        <motion.div
          className="page-board"
          initial={{ y: -36, rotate: -1.2 }}
          animate={{ y: 0, rotate: 0 }}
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
          <motion.figure
            className="page-poster"
            initial={{ y: 40, rotate: 6 }}
            animate={{ y: 0, rotate: 2 }}
            transition={{ ...SPRING, delay: 0.1 }}
          >
            <img
              src={image}
              alt={t(alt)}
              width={1040}
              height={650}
              fetchPriority="high"
              style={{ objectPosition: focus }}
            />
          </motion.figure>
        )}
      </div>
      <div className="page-kolam" aria-hidden="true">
        <span className="kolam" />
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
