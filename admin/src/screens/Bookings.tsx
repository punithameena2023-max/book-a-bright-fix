import { useState } from "react";
import { Globe, PhoneCall, Plus, Search } from "lucide-react";
import type { Booking } from "../data";
import { clock, day, isClosed, isNew, rupees, serviceName } from "../format";
import { Empty, Header, Pill, go, useStore } from "../ui";

const FILTERS = [
  { id: "new", label: "New", match: (b: Booking) => isNew(b.status) },
  { id: "active", label: "Active", match: (b: Booking) => !isNew(b.status) && !isClosed(b.status) },
  { id: "done", label: "Done", match: (b: Booking) => b.status === "completed" },
  { id: "all", label: "All", match: () => true },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function Bookings() {
  const { data } = useStore();
  const [filter, setFilter] = useState<FilterId>(
    () => (sessionStorage.getItem("qs-filter") as FilterId | null) ?? "new",
  );
  const [query, setQuery] = useState("");
  const wanted = query.trim().toLowerCase();
  const match = FILTERS.find((f) => f.id === filter)!.match;
  // A search looks through every booking, whichever tab is open.
  const list = data.bookings.filter((b) =>
    wanted
      ? `${b.customer_name} ${b.phone} ${b.reference} ${b.pickup}`.toLowerCase().includes(wanted)
      : match(b),
  );

  return (
    <>
      <Header title="Bookings" />
      <div className="tabs" role="tablist">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => {
              sessionStorage.setItem("qs-filter", f.id);
              setFilter(f.id);
            }}
          >
            {f.label}
            {f.id !== "all" && f.id !== "done" && (
              <b>{data.bookings.filter((b) => f.match(b)).length}</b>
            )}
          </button>
        ))}
      </div>
      <main className="page">
        <label className="search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Name, mobile, place or reference"
            aria-label="Search bookings"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {list.map((b) => {
          const provider = data.providers.find((p) => p.id === b.provider_id);
          const account = data.accounts.get(b.id);
          return (
            <button className="card" type="button" key={b.id} onClick={() => go(`/b/${b.id}`)}>
              <span className="card-top">
                <strong>{b.customer_name}</strong>
                <Pill status={b.status} />
              </span>
              <span className="card-line">
                {serviceName(b.category_slug)}
                {b.service_option && ` · ${b.service_option}`}
              </span>
              <span className="card-line muted">
                {day(b.service_date)}, {clock(b.pickup_time)} · {b.pickup}
              </span>
              <span className="card-foot">
                <span className="source">
                  {b.source === "website" ? <Globe size={14} /> : <PhoneCall size={14} />}
                  {b.source === "website" ? "Website" : "Phone"}
                </span>
                {provider && <span>→ {provider.business_name}</span>}
                {account?.commission != null && <span>{rupees(account.commission)}</span>}
              </span>
            </button>
          );
        })}
        {!list.length && (
          <Empty>
            {wanted
              ? "Nothing matches that."
              : filter === "new"
                ? "No new bookings. Website bookings appear here on their own."
                : "Nothing here yet."}
          </Empty>
        )}
      </main>
      <button className="fab" type="button" onClick={() => go("/new")}>
        <Plus size={20} aria-hidden="true" /> New booking
      </button>
    </>
  );
}
