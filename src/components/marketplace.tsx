import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Clock3,
  Handshake,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Category } from "@/lib/catalog";

export function Brand() {
  return (
    <Link to="/" className="brand flex items-center gap-2.5">
      <img
        src="/images/quick-service-logo.webp.jpeg"
        alt="Quick Service"
        className="h-12 w-auto max-w-[190px] object-contain"
      />

      <span className="whitespace-nowrap text-lg font-extrabold tracking-tight">
        <span className="text-white">Quick</span>{" "}
        <span className="text-[#14B8A6]">Service</span>
      </span>
    </Link>
  );
}

export function PageTitle({
  title,
  description,
  kicker = "QUICK SERVICE",
}: {
  title: string;
  description?: string;
  kicker?: string;
}) {
  return (
    <section className="page-title">
      <div className="container-site">
        <div className="eyebrow text-primary">{kicker}</div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}

export function ServiceCard({ category }: { category: Category }) {
  return (
    <Link
      to="/services/$category"
      params={{ category: category.slug }}
      className="service-card"
    >
      <img src={category.image} alt={category.name} loading="lazy" />
      <div className="service-card-body">
        <h3>{category.name}</h3>
        <p>{category.description}</p>
        <div className="service-card-arrow">
          Explore service
          <ArrowUpRight size={16} />
        </div>
      </div>
    </Link>
  );
}

export function TrustStrip() {
  return (
    <div className="trust-strip">
      <div className="container-site trust-inner">
        {[
          {
            icon: ShieldCheck,
            title: "Approved professionals",
            text: "Reviewed before they join",
          },
          {
            icon: MapPin,
            title: "Local expertise",
            text: "Your town. Your people.",
          },
          {
            icon: Clock3,
            title: "Convenient booking",
            text: "At a time that works for you",
          },
          {
            icon: Handshake,
            title: "Support that cares",
            text: "Here from start to finish",
          },
        ].map((item) => (
          <div className="trust-item" key={item.title}>
            <item.icon />
            <div>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Steps() {
  return (
    <div className="step-grid">
      {[
        {
          icon: MapPin,
          title: "Find your service",
          text: "Choose what you need from our range of local services.",
        },
        {
          icon: Clock3,
          title: "Pick your time",
          text: "Tell us where and when. Add any details that matter to you.",
        },
        {
          icon: CheckCircle2,
          title: "We take it from here",
          text: "Our team reviews your request and connects you with an approved professional.",
        },
      ].map((item, index) => (
        <div key={item.title}>
          <div className="step-number">
            <item.icon size={24} />
          </div>
          <span className="text-xs text-primary font-semibold">
            STEP 0{index + 1}
          </span>
          <h3 className="mt-2">{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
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
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {all && (
        <Button variant="link" asChild className="px-0 shrink-0 text-xs">
          <Link to="/services" search={{ q: "" }}>
            View all services
            <ArrowRight />
          </Link>
        </Button>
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
  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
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
  return (
    <div className="empty-state">
      <Handshake />
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  );
}
