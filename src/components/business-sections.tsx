import { useEffect, useState } from "react";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Clock,
  Youtube,
  Phone,
  MessageCircle,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";

/* Every block here returns null until its data is filled in src/lib/business.ts. */

export function AnnouncementBar() {
  if (!business.announcement) return null;
  return <div className="announcement">{business.announcement}</div>;
}

export function Testimonials() {
  const t = useT();
  if (!business.testimonials.length) return null;
  return (
    <section className="section">
      <div className="container-site">
        <div className="section-heading">
          <div>
            <h2>{t("What customers say")}</h2>
          </div>
          {business.googleProfileUrl && (
            <a
              className="text-link shrink-0"
              href={business.googleProfileUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t("Read our Google reviews")}
            </a>
          )}
        </div>
        <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {business.testimonials.map((item) => (
            <li key={`${item.name}-${item.quote}`} className="border-t border-foreground pt-5">
              <blockquote className="text-lg leading-8">“{item.quote}”</blockquote>
              <p className="mt-3 text-[15px] text-muted-foreground">
                {[item.name, item.area, item.service].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Gallery() {
  const t = useT();
  if (!business.gallery.length) return null;
  return (
    <section className="section">
      <div className="container-site">
        <div className="section-heading">
          <div>
            <h2>{t("Our recent work")}</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {business.gallery.map((photo) => (
            <figure key={photo.src}>
              <img
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
              />
              {photo.caption && (
                <figcaption className="mt-2 text-[15px] text-muted-foreground">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team() {
  const t = useT();
  if (!business.team.length) return null;
  return (
    <section className="mb-14">
      <h2 className="mb-6 text-2xl font-bold tracking-tight">{t("The people you deal with")}</h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {business.team.map((member) => (
          <li key={member.name}>
            {member.photo && (
              <img
                src={member.photo}
                alt={member.name}
                width={400}
                height={400}
                loading="lazy"
                className="mb-3 aspect-square w-full rounded-xl object-cover"
              />
            )}
            <p className="font-semibold">{member.name}</p>
            <p className="text-[15px] text-muted-foreground">{member.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { url: business.socials.facebook, label: "Facebook", Icon: Facebook },
    { url: business.socials.instagram, label: "Instagram", Icon: Instagram },
    { url: business.socials.youtube, label: "YouTube", Icon: Youtube },
    { url: business.googleProfileUrl, label: "Google", Icon: MapPin },
  ].filter((link) => link.url);
  if (!links.length) return null;
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      {links.map(({ url, label, Icon }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="inline-flex size-11 items-center justify-center rounded-lg border border-current/25"
        >
          <Icon size={20} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function ContactDetails() {
  const t = useT();
  const items = [
    { Icon: Phone, label: "Phone", value: business.phone, href: business.phoneHref },
    { Icon: MessageCircle, label: "WhatsApp", value: business.phone, href: business.whatsappUrl },
    { Icon: MapPin, label: "Service area", value: t("Aruppukottai, Tamil Nadu"), href: "" },
    { Icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
    { Icon: Building2, label: "Address", value: business.address, href: "" },
    { Icon: Clock, label: "Opening hours", value: business.hours, href: "" },
  ].filter((item) => item.value);

  return (
    <div>
      <dl className="contact-grid">
        {items.map(({ Icon, label, value, href }) => (
          <div key={label}>
            <dt>
              <Icon size={18} aria-hidden="true" />
              {t(label)}
            </dt>
            <dd>{href ? <a href={href}>{value}</a> : value}</dd>
          </div>
        ))}
      </dl>
      <SocialLinks className="mt-6" />
    </div>
  );
}

export function ServiceAreas() {
  const t = useT();
  if (!business.serviceAreas.length) return null;
  return (
    <section className="mb-14">
      <h2 className="mb-4 text-2xl font-bold tracking-tight">{t("Where we work")}</h2>
      <ul className="flex flex-wrap gap-2">
        {business.serviceAreas.map((area) => (
          <li key={area} className="rounded-lg border border-border bg-card px-4 py-2">
            {area}
          </li>
        ))}
      </ul>
    </section>
  );
}

const CONSENT_KEY = "qs-analytics-consent";

/** Loads Google Analytics only after the visitor accepts. Inactive without an ID. */
export function AnalyticsConsent() {
  const t = useT();
  const id = business.gaMeasurementId;
  const [choice, setChoice] = useState<string | null>("pending");

  useEffect(() => {
    setChoice(window.localStorage.getItem(CONSENT_KEY));
  }, []);

  useEffect(() => {
    if (!id || choice !== "yes" || document.getElementById("ga-script")) return;
    const script = document.createElement("script");
    script.id = "ga-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
    const w = window as unknown as { dataLayer: unknown[] };
    w.dataLayer = w.dataLayer || [];
    function gtag(..._args: unknown[]) {
      // gtag expects the arguments object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", id);
  }, [id, choice]);

  if (!id || choice !== null) return null;

  function decide(value: "yes" | "no") {
    window.localStorage.setItem(CONSENT_KEY, value);
    setChoice(value);
  }

  return (
    <div className="consent" role="region" aria-label={t("Cookie notice")}>
      <p>{t("We use analytics cookies to count visits. Is that all right?")}</p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => decide("no")}>
          {t("No thanks")}
        </Button>
        <Button onClick={() => decide("yes")}>{t("Accept")}</Button>
      </div>
    </div>
  );
}
