import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Handshake } from "lucide-react";
import type { Category } from "@/lib/catalog";
import { useT } from "@/lib/i18n";
import { priceLabel } from "@/lib/business";

export function BrandMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--primary)" />
      <rect x="13" y="4.5" width="6" height="2.6" rx="1.3" fill="var(--background)" />
      <circle cx="16" cy="18" r="8.6" fill="none" stroke="var(--background)" strokeWidth="2.4" />
      <path d="M16 18V12.6" stroke="var(--marigold)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 18l3.6 2.4" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Quick Service home">
      <BrandMark />
      <span className="whitespace-nowrap">Quick Service</span>
    </Link>
  );
}

export function PageTitle({
  title,
  description,
  kicker = "Quick Service",
}: {
  title: string;
  description?: string;
  kicker?: string;
}) {
  const t = useT();
  return (
    <section className="page-title">
      <div className="container-site">
        <div className="eyebrow">{t(kicker)}</div>
        <h1>{t(title)}</h1>
        {description && <p>{t(description)}</p>}
      </div>
    </section>
  );
}

/**
 * Services as an index on the left and a large preview on the right.
 * The preview follows the row that is crossing the reading line while the
 * page scrolls, and also follows the pointer or keyboard focus. On touch
 * screens the preview is hidden and each row shows its own thumbnail.
 */
export function ServiceExplorer({ categories }: { categories: Category[] }) {
  const t = useT();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const lastPointer = useRef({ x: -1, y: -1 });
  const current = categories[Math.min(active, categories.length - 1)];

  // Scrolling: the row inside a thin band near the top third becomes active.
  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset["index"]);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    list.querySelectorAll(".explorer-row").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [categories]);

  // Pointer: only real movement counts, so rows sliding under a still cursor
  // while scrolling do not override the scroll position.
  function onPointerMove(event: React.PointerEvent, index: number) {
    const last = lastPointer.current;
    if (event.clientX === last.x && event.clientY === last.y) return;
    lastPointer.current = { x: event.clientX, y: event.clientY };
    setActive(index);
  }

  if (!current) return null;
  const position = categories.indexOf(current) + 1;

  return (
    <div className="explorer">
      <ul className="explorer-list" ref={listRef}>
        {categories.map((category, index) => (
          <li key={category.slug}>
            <Link
              to="/services/$category"
              params={{ category: category.slug }}
              className="explorer-row"
              data-index={index}
              data-active={category.slug === current.slug}
              onPointerMove={(event) => onPointerMove(event, index)}
              onFocus={() => setActive(index)}
            >
              <span className="explorer-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <img
                className="explorer-thumb"
                src={category.image}
                alt=""
                width={80}
                height={60}
                loading="lazy"
                decoding="async"
              />
              <span className="explorer-text">
                <h3>{t(category.name)}</h3>
                <p>{t(category.description)}</p>
              </span>
              <ArrowRight className="explorer-arrow" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="explorer-preview" aria-hidden="true">
        <Link
          to="/services/$category"
          params={{ category: current.slug }}
          tabIndex={-1}
          className="explorer-frame"
        >
          {categories.map((category) => (
            <img
              key={category.slug}
              className="explorer-img"
              data-active={category.slug === current.slug}
              src={category.image}
              alt=""
              width={1040}
              height={585}
              loading="lazy"
              decoding="async"
            />
          ))}
        </Link>
        <div className="explorer-caption" key={current.slug}>
          <p className="explorer-count">
            {String(position).padStart(2, "0")} / {String(categories.length).padStart(2, "0")}
          </p>
          <h3>{t(current.name)}</h3>
          <p>{t(current.description)}</p>
          {priceLabel(current.slug) && (
            <p className="font-semibold">{t("From {price}", { price: priceLabel(current.slug)! })}</p>
          )}
          <span className="text-link">
            {t("See options")}
            <ArrowRight className="ml-1.5 inline size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  {
    title: "Choose what you need",
    text: "Pick a service and, where it applies, the size or vehicle you want.",
  },
  {
    title: "Say where and when",
    text: "Add the address, the date and any details a provider should know.",
  },
  {
    title: "We confirm it",
    text: "Our team reviews the request and assigns an approved local provider.",
  },
];

export function Steps() {
  const t = useT();
  return (
    <ol className="step-grid" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {STEPS.map((item, index) => (
        <li key={item.title}>
          <div className="step-number" aria-hidden="true">
            {index + 1}
          </div>
          <h3>{t(item.title)}</h3>
          <p>{t(item.text)}</p>
        </li>
      ))}
    </ol>
  );
}

export function SectionHeading({
  title,
  description,
  all = false,
}: {
  title: string;
  description?: string;
  all?: boolean;
}) {
  const t = useT();
  return (
    <div className="section-heading">
      <div>
        <h2>{t(title)}</h2>
        {description && <p>{t(description)}</p>}
      </div>
      {all && (
        <Link to="/services" search={{ q: "" }} className="text-link shrink-0">
          {t("Browse all services")}
          <ArrowRight className="ml-1.5 inline size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function Status({ status }: { status: string }) {
  return (
    <span className={`status status-${status}`}>
      {status.replaceAll("_", " ")}
    </span>
  );
}

export function Field({
  label,
  name,
  required = false,
  type = "text",
  defaultValue = "",
  maxLength,
  ...rest
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  defaultValue?: string;
  maxLength?: number;
  min?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const t = useT();
  return (
    <div className="field">
      <label htmlFor={name}>
        {t(label)}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        maxLength={maxLength ?? 100}
        {...rest}
      />
    </div>
  );
}

export function EmptyState({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  const t = useT();
  return (
    <div className="empty-state">
      <Handshake />
      <h3>{t(title)}</h3>
      <p>{t(text)}</p>
      {action}
    </div>
  );
}
