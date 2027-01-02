import { useState } from "react";
import { Phone, Plus, Search } from "lucide-react";
import { categories } from "../../../src/lib/catalog";
import { updateProvider, type Provider } from "../data";
import { rupees, serviceName, telHref } from "../format";
import { Contact, Empty, Header, go, useStore } from "../ui";
import { ProviderForm } from "./ProviderForm";

export function Providers() {
  const { data } = useStore();
  const [query, setQuery] = useState("");
  const [slug, setSlug] = useState("");
  const wanted = query.trim().toLowerCase();
  const list = data.providers
    .filter(
      (p) =>
        (!slug || p.category_slug === slug) &&
        `${p.business_name} ${p.phone} ${p.city} ${p.bio}`.toLowerCase().includes(wanted),
    )
    // Applications waiting for an answer come first.
    .sort((a, b) => Number(b.approval === "pending") - Number(a.approval === "pending"));

  return (
    <>
      <Header title="Providers" />
      <main className="page">
        <label className="search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Name, mobile or area"
            aria-label="Search providers"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select aria-label="Service" value={slug} onChange={(e) => setSlug(e.target.value)}>
          <option value="">All services</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        {list.map((p) => (
          <div className="row" key={p.id}>
            <button type="button" className="row-main" onClick={() => go(`/p/${p.id}`)}>
              <strong>{p.business_name}</strong>
              <small>
                {serviceName(p.category_slug)}
                {p.approval === "pending" && " · applied, waiting for you"}
                {p.approval === "rejected" && " · rejected"}
                {p.approval === "approved" && !p.available && " · not available"}
              </small>
            </button>
            <a className="round" href={telHref(p.phone)} aria-label={`Call ${p.business_name}`}>
              <Phone size={18} />
            </a>
          </div>
        ))}
        {!list.length && <Empty>No providers yet. Add the people you already work with.</Empty>}
      </main>
      <button className="fab" type="button" onClick={() => go("/p/new")}>
        <Plus size={20} aria-hidden="true" /> Add provider
      </button>
    </>
  );
}

export function ProviderPage({ id }: { id: string }) {
  const { data } = useStore();
  const provider = data.providers.find((p) => p.id === id);
  const jobs = data.bookings.filter((b) => b.provider_id === id && b.status === "completed");
  const earned = jobs.reduce((sum, b) => sum + (data.accounts.get(b.id)?.commission ?? 0), 0);

  return (
    <>
      <Header title={provider ? provider.business_name : "Add provider"} back />
      <main className="page">
        {provider && (
          <>
            <section className="panel">
              <p className="who">
                {provider.phone}
                <span>
                  {jobs.length} completed {jobs.length === 1 ? "job" : "jobs"} · {rupees(earned)}{" "}
                  commission
                </span>
              </p>
              <Contact phone={provider.phone} />
            </section>
            <Standing provider={provider} />
          </>
        )}
        <section className="panel">
          {provider && <h3>Details</h3>}
          <ProviderForm
            key={provider?.id ?? "new"}
            provider={provider}
            onSaved={() => history.back()}
          />
        </section>
      </main>
    </>
  );
}

function Standing({ provider }: { provider: Provider }) {
  const { run, busy } = useStore();

  if (provider.approval !== "approved")
    return (
      <section className="panel stack">
        <p className="hint">
          {provider.approval === "pending"
            ? "Applied on the website. Approve to give them jobs."
            : "This application was rejected."}
        </p>
        <button
          type="button"
          className="btn btn-primary btn-wide"
          disabled={busy}
          onClick={() =>
            void run(() => updateProvider(provider.id, { approval: "approved" }), "Approved")
          }
        >
          Approve
        </button>
        {provider.approval === "pending" && (
          <button
            type="button"
            className="btn btn-quiet btn-wide"
            disabled={busy}
            onClick={() =>
              void run(() => updateProvider(provider.id, { approval: "rejected" }), "Rejected")
            }
          >
            Reject
          </button>
        )}
      </section>
    );

  return (
    <section className="panel">
      <label className="switch">
        <input
          type="checkbox"
          checked={provider.available}
          disabled={busy}
          onChange={(e) =>
            void run(() => updateProvider(provider.id, { available: e.target.checked }))
          }
        />
        Available for jobs
      </label>
    </section>
  );
}
