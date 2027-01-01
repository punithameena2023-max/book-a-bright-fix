import { useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { Check, Search, UserRound } from "lucide-react";
import { categories, localServices, type Category } from "@/lib/catalog";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";
import { useAccount } from "@/lib/session";
import { useCalm } from "@/components/motion";
import { HeroRoad } from "./street";

const HERO_PHOTO = "/images/optimized/quick-service-home.webp";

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

/** Says what logging in is for, up front. Hidden once someone is logged in. */
function AccountStrip() {
  const t = useT();
  const { user } = useAccount();
  if (user) return null;

  return (
    <div className="hero-account">
      <p>
        <UserRound size={18} aria-hidden="true" />
        {t(
          "Log in to book a service and follow your request. Service providers register here too.",
        )}
      </p>
      <div>
        <Link to="/auth" search={{ mode: "login" }} className="btn btn-solid">
          {t("Log in")}
        </Link>
        <Link to="/auth" search={{ mode: "signup" }} className="btn">
          {t("Register")}
        </Link>
      </div>
    </div>
  );
}

/**
 * The town's name painted on a board like the one at its railway station,
 * with a photograph pasted across its edge.
 */
export function Hero() {
  const t = useT();
  const { calm } = useCalm();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const posterY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const posterTilt = useTransform(scrollYProgress, [0, 1], [2.5, -2]);
  const boardY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const spring = { type: "spring", stiffness: 120, damping: 16 } as const;

  return (
    <section className="hero tiles" ref={ref}>
      <div className="container-site">
        {/* Entrances only move things: nothing is hidden before the script runs. */}
        <motion.div style={{ y: calm ? 0 : boardY }}>
          <motion.div
            className="board"
            initial={{ y: -48, rotate: -1.6 }}
            animate={{ y: 0, rotate: 0 }}
            transition={spring}
          >
            <p className="board-tamil" lang="ta">
              அருப்புக்கோட்டை
            </p>
            <p className="board-latin" lang="en">
              ARUPPUKOTTAI
            </p>
            <p className="board-meta">Tamil Nadu · 626101</p>
          </motion.div>
        </motion.div>
      </div>

      <HeroRoad />

      <div className="container-site">
        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ y: 28 }}
            animate={{ y: 0 }}
            transition={{ ...spring, delay: 0.1 }}
          >
            <h1>
              {t("All local services")} <mark>{t("at one place")}</mark>
            </h1>
            <p className="hero-lede">
              {t(
                "Water tankers, travels, autos, JCB and tractors, septic tank cleaning, wedding crews and plumbers. Tell us what you need and when. Our team reviews it and sends an approved local provider.",
              )}
            </p>

            <SearchBox />

            <AccountStrip />

            <ul className="hero-facts">
              {[
                "Every request is checked by our team",
                "Providers are approved first",
                "No online payment",
              ].map((fact) => (
                <li key={fact}>
                  <Check size={17} strokeWidth={3} aria-hidden="true" />
                  {t(fact)}
                </li>
              ))}
            </ul>

            <p className="hero-call">
              {t("Prefer to talk? Call")} <a href={business.phoneHref}>{business.phone}</a>
            </p>
          </motion.div>

          <motion.figure
            className="hero-poster"
            style={{ y: calm ? 0 : posterY, rotate: calm ? 2.5 : posterTilt }}
          >
            <motion.div
              initial={{ y: 70, rotate: 7 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ ...spring, delay: 0.2 }}
            >
              <img
                src={HERO_PHOTO}
                alt="A local service professional showing a booking on a tablet to a customer at her home"
                width={1672}
                height={941}
                fetchPriority="high"
              />
            </motion.div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
