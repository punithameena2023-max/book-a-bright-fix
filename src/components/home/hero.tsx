import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Bus,
  Check,
  CircleUserRound,
  Droplets,
  PartyPopper,
  Search,
  Tractor,
  Wrench,
} from "lucide-react";
import { categories, localServices, type Category } from "@/lib/catalog";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";

const HERO_PHOTO = "/images/optimized/quick-service-home.webp";

const QUICK = [
  { slug: "water", label: "Water supply", Icon: Droplets },
  { slug: "travel", label: "Car, van & bus", Icon: Bus },
  { slug: "tractor", label: "Tractor service", Icon: Tractor },
  { slug: "acting-drivers", label: "Acting drivers", Icon: CircleUserRound },
  { slug: "marriage", label: "Marriage Services", Icon: PartyPopper },
  { slug: "local", label: "Local Services", Icon: Wrench },
];

/** Words people type that do not appear in a category's own name. */
const EXTRA_WORDS: Record<string, string> = {
  water: "tanker lorry",
  travel: "taxi cab tour trip",
  auto: "rickshaw",
  goods: "lorry truck shifting",
  heavy: "jcb crane",
  local: "painter plumber electrician mechanic mehendi mehandi makeup",
  marriage: "wedding function",
  photography: "photographer video camera",
  "real-estate": "house land plot",
};

function SearchBox() {
  const t = useT();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = words.length
    ? categories
        .filter((category) => {
          const haystack = [
            category.name,
            t(category.name),
            category.description,
            EXTRA_WORDS[category.slug] ?? "",
            ...category.groups.flatMap((group) => group.options),
            ...(category.slug === "local" ? localServices.map((s) => s.name) : []),
          ]
            .join(" ")
            .toLowerCase();
          return words.every((word) => haystack.includes(word));
        })
        .slice(0, 5)
    : [];
  const show = open && words.length > 0;

  function go(category: Category) {
    setOpen(false);
    void navigate({ to: "/services/$category", params: { category: category.slug } });
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!show || !matches.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + matches.length + (i < 0 && step < 0 ? 1 : 0)) % matches.length);
    } else if (event.key === "Enter" && active >= 0 && matches[active]) {
      event.preventDefault();
      go(matches[active]);
    }
  }

  return (
    <form
      className="hero-search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        void navigate({ to: "/services", search: { q: query.trim() } });
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Search className="hero-search-icon" size={20} aria-hidden="true" />
      <input
        type="search"
        role="combobox"
        aria-label={t("Search services")}
        aria-expanded={show}
        aria-controls="hero-suggestions"
        aria-autocomplete="list"
        aria-activedescendant={show && active >= 0 ? `hero-option-${active}` : undefined}
        autoComplete="off"
        placeholder={t("What do you need? e.g. tanker, taxi, painter")}
        maxLength={100}
        value={query}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(-1);
          setOpen(true);
        }}
      />
      <button type="submit">{t("Search")}</button>

      <ul id="hero-suggestions" role="listbox" className="hero-suggest" hidden={!show}>
        {matches.map((category, index) => (
          <li
            key={category.slug}
            id={`hero-option-${index}`}
            role="option"
            aria-selected={index === active}
            // Keep focus in the input so the list does not close before the click lands.
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(index)}
            onClick={() => go(category)}
          >
            <img src={category.image} alt="" width={56} height={40} />
            <span>
              <strong>{t(category.name)}</strong>
              <small>{t(category.description)}</small>
            </span>
          </li>
        ))}
        {!matches.length && (
          <li className="hero-suggest-empty" role="presentation">
            {t("No match. Press Enter to search all services.")}
          </li>
        )}
      </ul>
    </form>
  );
}

export function Hero() {
  const t = useT();
  return (
    <section className="hero">
      <div className="hero-banner">
        <img
          className="hero-bg"
          src={HERO_PHOTO}
          alt="A local service professional showing a booking on a tablet to a customer at her home"
          width={1672}
          height={941}
          fetchPriority="high"
        />
        <div className="hero-inner">
          <div className="hero-content fade-in">
            <a className="hero-place" href="#our-town">
              <img src="/images/town/station-board-badge.webp" alt="" width={60} height={36} />
              {t("Aruppukkottai, Tamil Nadu")}
            </a>
            <h1>
              {t("Local help for the whole town,")} <mark>{t("booked from one page.")}</mark>
            </h1>
            <p className="hero-lede">
              {t(
                "Water tankers, cars and vans, tractors, wedding crews, mechanics. Tell us what you need and when. Our team reviews it and sends an approved local provider.",
              )}
            </p>

            <SearchBox />

            <ul className="hero-facts">
              {[
                "Every request is checked by our team",
                "Providers are approved first",
                "No online payment",
              ].map((fact) => (
                <li key={fact}>
                  <Check size={16} aria-hidden="true" />
                  {t(fact)}
                </li>
              ))}
            </ul>

            <p className="hero-call">
              {t("Prefer to talk? Call")} <a href={business.phoneHref}>{business.phone}</a>
            </p>
          </div>
        </div>
      </div>

      <nav className="quick-rail" aria-label={t("Popular services")}>
        <ul>
          {QUICK.map(({ slug, label, Icon }) => (
            <li key={slug}>
              <Link to="/services/$category" params={{ category: slug }}>
                <span>
                  <Icon size={22} aria-hidden="true" />
                </span>
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
