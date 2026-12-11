import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  MapPin,
  Search,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroUrl, categories, pageHead } from "@/lib/catalog";
import { catalogOptions } from "@/lib/queries";
import { ServiceCard, SectionHeading, TrustStrip, Steps } from "@/components/marketplace";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Your Trusted Local Services",
      "Trusted local services, one quick request away. Water supply, travel, goods vehicles, wedding services and local professionals in Aruppukkottai.",
      heroUrl,
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogOptions),
  component: Index,
});
function Index() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { data } = useSuspenseQuery(catalogOptions);
  const active = categories.filter((c) => data.categories.some((row) => row.slug === c.slug));
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src={heroUrl}
          alt="A local service professional welcomed into a family home"
          fetchPriority="high"
        />
        <div className="container-site hero-content fade-in">
          <div className="eyebrow">
            <span className="size-1.5 rounded-full bg-primary" />
            Now serving Aruppukkottai, Tamil Nadu
          </div>
          <h1>
            Your Trusted Local
            <br />
            Services,{" "}
            <span>
              All in
              <br />
              One Place.
            </span>
          </h1>
          <p className="hero-subtitle">
            Trusted local services, one quick request away.
            <br />
            From water tankers to wedding setups, find reliable local help.
          </p>
          <form
            className="hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/services", search: { q: search.trim() } });
            }}
          >
            <div className="hero-location">
              <MapPin size={17} className="text-primary" />
              <select aria-label="Service location">
                <option>Aruppukkottai</option>
              </select>
            </div>
            <Search size={17} className="text-muted-foreground shrink-0" />
            <input
              aria-label="Search services"
              placeholder="What service do you need?"
              maxLength={100}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button type="submit">
              Search
              <ArrowRight size={15} />
            </Button>
          </form>
          <div className="hero-tags">
            <span>Popular:</span>
            {[["Water Supply", "water"], ["Car, Van & Bus", "travel"], ["Local Services", "local"]].map(([name = "", slug = "local"]) => (
              <Link
                key={name}
                className="hero-tag"
                to="/services/$category"
                params={{ category: slug }}
              >
                {name}
              </Link>
            ))}
          </div>
          <div className="hero-note">
            <span className="bg-accent text-primary p-2.5 rounded-full">
              <ShieldCheck size={23} />
            </span>
            <div>
              <strong className="block text-xs font-bold">Good service. Real peace of mind.</strong>
              <span className="text-[11px] text-muted-foreground">
                Local professionals. Personal care.
              </span>
            </div>
          </div>
        </div>
      </section>
      <TrustStrip />
      <section className="section">
        <div className="container-site">
          <SectionHeading
            title="What can we help you with?"
            description="Everyday needs. Expert hands. Explore services made for your neighbourhood."
            all
          />
          <div className="category-grid">
            {active.map((category) => (
              <ServiceCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-muted border-y border-border">
        <div className="container-site">
          <div className="text-center mb-10">
            <div className="eyebrow text-primary justify-center">LESS HASSLE. MORE LIVING.</div>
            <h2 className="font-extrabold text-3xl mt-3">A little help goes a long way.</h2>
            <p className="text-sm text-muted-foreground mt-3">
              From finding a service to getting it done, we keep things simple.
            </p>
          </div>
          <Steps />
        </div>
      </section>
      <section className="section">
        <div className="container-site">
          <SectionHeading
            title="A few favourites, for everyday life"
            description="Popular choices for a home that runs smoothly."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {active
              .filter((c) => ["marriage", "goods", "photography"].includes(c.slug))
              .map((c) => (
                <Link
                  to="/services/$category"
                  params={{ category: c.slug }}
                  key={c.slug}
                  className="service-card"
                >
                  <img src={c.image} alt={c.name} className="!h-52" loading="lazy" />
                  <div className="p-5 flex justify-between gap-4">
                    <div>
                      <h3>{c.name}</h3>
                      <p>{c.description}</p>
                    </div>
                    <ArrowUpRight className="text-primary shrink-0" size={20} />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <section className="section bg-accent">
        <div className="container-site flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="eyebrow text-primary">
              <Sparkles size={15} />
              ROOTED IN OUR COMMUNITY
            </div>
            <h2 className="text-3xl font-extrabold mt-3">Local people. A personal touch.</h2>
            <p className="text-sm text-muted-foreground max-w-xl leading-7 mt-3">
              We're starting right here in Aruppukkottai, bringing dependable help closer to home.
              One neighbourhood, one connection, one job well done at a time.
            </p>
            <div className="flex gap-5 text-xs font-semibold mt-5">
              <span className="flex gap-1.5 items-center">
                <CheckCircle2 size={16} className="text-primary" />
                Admin-reviewed providers
              </span>
              <span className="flex gap-1.5 items-center">
                <CheckCircle2 size={16} className="text-primary" />
                Clear booking updates
              </span>
            </div>
          </div>
          <Button size="lg" asChild>
            <Link to="/services" search={{ q: "" }}>
              Book a service
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section">
        <div className="container-site">
          <SectionHeading
            title="Meet your local professionals"
            description="Good people. Great skills. Ready to make a difference."
          />
          {data.providers.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-5">
              {data.providers.map((p) => (
                <div className="form-panel" key={p.id}>
                  <span className="text-primary">
                    <ShieldCheck />
                  </span>
                  <h3 className="font-bold mt-4">{p.business_name}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{p.city}</p>
                  <p className="text-sm mt-3">{p.bio}</p>
                  <Button variant="link" asChild className="px-0 mt-3">
                    <Link
                      to="/services/$category"
                      params={{ category: p.category_slug ?? "local" }}
                    >
                      View service
                      <ArrowRight />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 border-y border-border py-7">
              <div>
                <h3 className="font-bold">Your skills could make someone's day.</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  We're welcoming our first local professionals. Join the Quick Service community.
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link to="/provider">
                  Become a provider
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          )}
          <div className="mt-12 flex items-center gap-4 text-muted-foreground">
            <span className="text-primary">
              <HandshakeIcon />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Our story is just beginning.
              </h3>
              <p className="text-xs mt-1">
                Customer reviews will appear here after real, completed services.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function HandshakeIcon() {
  return <ShieldCheck size={26} />;
}
