import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarCheck,
  CircleHelp,
  Compass,
  FileText,
  Info,
  LayoutDashboard,
  LayoutGrid,
  LifeBuoy,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Route,
  Scale,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { Brand } from "./marketplace";
import { SocialLinks } from "./business-sections";
import { MotionToggle } from "./motion";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";

type Item = { to: string; label: string; Icon: LucideIcon };

const COLUMNS: { title: string; Icon: LucideIcon; items: Item[] }[] = [
  {
    title: "Explore",
    Icon: Compass,
    items: [
      { to: "/services", label: "All services", Icon: LayoutGrid },
      { to: "/how-it-works", label: "How it works", Icon: Route },
      { to: "/tips", label: "Guides", Icon: BookOpen },
      { to: "/about", label: "About", Icon: Info },
      { to: "/provider", label: "Become a provider", Icon: UserPlus },
    ],
  },
  {
    title: "Help",
    Icon: LifeBuoy,
    items: [
      { to: "/contact", label: "Contact", Icon: MessageSquare },
      { to: "/faq", label: "FAQ", Icon: CircleHelp },
      { to: "/dashboard", label: "My bookings", Icon: CalendarCheck },
      { to: "/admin", label: "Business dashboard", Icon: LayoutDashboard },
    ],
  },
  {
    title: "Legal",
    Icon: Scale,
    items: [
      { to: "/privacy", label: "Privacy policy", Icon: Lock },
      { to: "/terms", label: "Terms & conditions", Icon: FileText },
    ],
  },
];

export function SiteFooter() {
  const t = useT();
  const address = business.address || t("Aruppukkottai, Tamil Nadu");

  const contacts = [
    { Icon: MessageCircle, label: "WhatsApp", value: business.phone, href: business.whatsappUrl },
    { Icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
    {
      Icon: MapPin,
      label: "Address",
      value: business.hours ? `${address} · ${business.hours}` : address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    },
  ].filter((contact) => contact.value);

  return (
    <footer className="footer">
      <div className="footer-kolam" aria-hidden="true" />

      <div className="container-site">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              {t(
                "Local services for Aruppukkottai, booked from one page and confirmed by our team.",
              )}
            </p>
            <SocialLinks className="mt-5" />
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={t(column.title)}>
              <h4>
                <column.Icon size={18} aria-hidden="true" />
                {t(column.title)}
              </h4>
              <ul className="footer-links">
                {column.items.map(({ to, label, Icon }) => (
                  <li key={to}>
                    <Link to={to} {...(to === "/services" ? { search: { q: "" } } : {})}>
                      <Icon size={17} aria-hidden="true" />
                      {t(label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <a className="footer-phone" href={business.phoneHref}>
          <span className="footer-chip">
            <Phone size={30} aria-hidden="true" />
          </span>
          <span>
            <small>{t("Prefer to talk? Call")}</small>
            <strong>{business.phone}</strong>
          </span>
        </a>

        <ul className="footer-contacts">
          {contacts.map(({ Icon, label, value, href }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className="footer-chip">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <span>
                  <small>{t(label)}</small>
                  {value}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="footer-wordmark" aria-hidden="true">
          <span lang="ta">அருப்புக்கோட்டை</span>
          <i />
          <span lang="en">Quick Service</span>
        </div>
      </div>

      <div className="footer-base">
        <div className="container-site footer-bottom">
          <span>© {new Date().getFullYear()} Quick Service. All rights reserved.</span>
          <MotionToggle />
          {business.credentials.map((item) => (
            <span key={item.label}>
              {item.label}: {item.value}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
