import { useState } from "react";
import { Bell, ChevronRight, LogOut, Mail, Users, Wrench } from "lucide-react";
import { askToNotify, canNotify, playAlert } from "../alerts";
import { db, setResolved, setServiceActive } from "../data";
import { dialable, telHref } from "../format";
import { Contact, Empty, Header, go, useStore } from "../ui";

export function More() {
  const { data } = useStore();
  const [permission, setPermission] = useState(() =>
    canNotify() ? Notification.permission : "denied",
  );
  const open = data.enquiries.filter((e) => !e.resolved).length;

  return (
    <>
      <Header title="More" />
      <main className="page">
        <button type="button" className="menu" onClick={() => go("/services")}>
          <Wrench size={20} /> Services <ChevronRight size={18} />
        </button>
        <button type="button" className="menu" onClick={() => go("/customers")}>
          <Users size={20} /> Customers <ChevronRight size={18} />
        </button>
        <button type="button" className="menu" onClick={() => go("/enquiries")}>
          <Mail size={20} /> Website enquiries {open > 0 && <b>{open}</b>}{" "}
          <ChevronRight size={18} />
        </button>

        <section className="panel stack">
          <h3>New booking alerts</h3>
          <p className="hint">
            Keep the app open, or in the background, to hear a website booking arrive.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-wide"
            onClick={async () => {
              setPermission(await askToNotify());
              playAlert();
            }}
          >
            <Bell size={18} /> {permission === "granted" ? "Test the alert" : "Turn on alerts"}
          </button>
          {permission === "denied" && (
            <p className="hint">Notifications are blocked. The sound still plays.</p>
          )}
        </section>

        <button type="button" className="menu" onClick={() => void db.auth.signOut()}>
          <LogOut size={20} /> Log out
        </button>
      </main>
    </>
  );
}

export function Services() {
  const { data, run, busy } = useStore();
  return (
    <>
      <Header title="Services" back />
      <main className="page">
        <p className="hint">Turn a service off to stop taking website bookings for it.</p>
        {data.services
          // Slugs from the first version of the site that are no longer offered.
          .filter(
            (s) =>
              s.active ||
              ![
                "taxi",
                "cleaning",
                "electrician",
                "plumbing",
                "ac",
                "appliance",
                "painting",
                "carpenter",
              ].includes(s.slug),
          )
          .map((s) => (
            <label className="row switch" key={s.slug}>
              {s.name}
              <input
                type="checkbox"
                checked={s.active}
                disabled={busy}
                onChange={(e) =>
                  void run(
                    () => setServiceActive(s.slug, e.target.checked),
                    e.target.checked ? "Taking bookings" : "Turned off",
                  )
                }
              />
            </label>
          ))}
      </main>
    </>
  );
}

export function Customers() {
  const { data } = useStore();
  const people = new Map<string, { name: string; phone: string; jobs: number; place: string }>();
  // Newest booking first, so the first name and address seen are the latest.
  for (const b of data.bookings) {
    const key = dialable(b.phone);
    const known = people.get(key);
    if (known) known.jobs += 1;
    else people.set(key, { name: b.customer_name, phone: b.phone, jobs: 1, place: b.pickup });
  }
  for (const p of data.profiles) {
    if (p.phone && !people.has(dialable(p.phone)))
      people.set(dialable(p.phone), {
        name: p.full_name,
        phone: p.phone,
        jobs: 0,
        place: p.address,
      });
  }

  return (
    <>
      <Header title="Customers" back />
      <main className="page">
        {[...people.values()].map((c) => (
          <div className="row" key={c.phone}>
            <a className="row-main" href={telHref(c.phone)}>
              <strong>{c.name || c.phone}</strong>
              <small>
                {c.phone} · {c.jobs} {c.jobs === 1 ? "booking" : "bookings"}
                {c.place && ` · ${c.place}`}
              </small>
            </a>
          </div>
        ))}
        {!people.size && <Empty>Customers appear here after their first booking.</Empty>}
      </main>
    </>
  );
}

export function Enquiries() {
  const { data, run, busy } = useStore();
  return (
    <>
      <Header title="Website enquiries" back />
      <main className="page">
        {data.enquiries.map((e) => {
          const mobile = e.message.match(/(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/)?.[0];
          return (
            <section className={`panel ${e.resolved ? "done" : ""}`} key={e.id}>
              <p className="who">
                {e.name}
                <span>
                  <a href={`mailto:${e.email}`}>{e.email}</a> ·{" "}
                  {new Date(e.created_at).toLocaleDateString("en-IN")}
                </span>
              </p>
              <p className="body">{e.message}</p>
              {mobile && <Contact phone={mobile} />}
              <label className="switch">
                <input
                  type="checkbox"
                  checked={e.resolved}
                  disabled={busy}
                  onChange={(event) => void run(() => setResolved(e.id, event.target.checked))}
                />
                Dealt with
              </label>
            </section>
          );
        })}
        {!data.enquiries.length && <Empty>Messages from the contact page appear here.</Empty>}
      </main>
    </>
  );
}
