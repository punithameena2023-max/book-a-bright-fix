import { useCallback, useEffect, useState } from "react";
import { Plus, Send } from "lucide-react";
import { categoryFor } from "../../../src/lib/catalog";
import {
  loadMessages,
  saveAccount,
  sendMessage,
  setStatus,
  type Account,
  type Booking as BookingRow,
  type Message,
} from "../data";
import { clock, day, isClosed, jobMessage, rupees, serviceName } from "../format";
import { ConfirmButton, Contact, Empty, Field, Header, Pill, useStore } from "../ui";
import { ProviderForm } from "./ProviderForm";

export function Booking({ id }: { id: string }) {
  const { data } = useStore();
  const booking = data.bookings.find((b) => b.id === id);

  if (!booking)
    return (
      <>
        <Header title="Booking" back />
        <main className="page">
          <Empty>This booking was not found.</Empty>
        </main>
      </>
    );

  const category = categoryFor(booking.category_slug);
  const rows: [string, string][] = [
    ["When", `${day(booking.service_date)}, ${clock(booking.pickup_time)}`],
    [category?.locationLabel ?? "Place", booking.pickup],
    [category?.dropLabel ?? "To", booking.drop_location],
    ["Vehicle", booking.vehicle],
    ...(category?.extras ?? []).map((f): [string, string] => [
      f.label,
      booking.details[f.name] ?? "",
    ]),
    ["Notes", booking.requirements],
  ];

  return (
    <>
      <Header title={booking.reference} back>
        <Pill status={booking.status} />
      </Header>
      <main className="page">
        <section className="panel">
          <h2>{serviceName(booking.category_slug)}</h2>
          {booking.service_option && <p className="option">{booking.service_option}</p>}
          <dl>
            {rows
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </section>

        <section className="panel">
          <h3>Customer · {booking.source === "website" ? "booked on website" : "called in"}</h3>
          <p className="who">
            {booking.customer_name}
            <span>{booking.phone}</span>
            {booking.email && <span>{booking.email}</span>}
          </p>
          <Contact phone={booking.phone} />
        </section>

        <Assign booking={booking} />
        <Money key={booking.id} booking={booking} />
        <Actions booking={booking} />
        {booking.customer_id && <Messages booking={booking} />}
      </main>
    </>
  );
}

function Assign({ booking }: { booking: BookingRow }) {
  const { data, run, busy } = useStore();
  const [changing, setChanging] = useState(false);
  const [adding, setAdding] = useState(false);
  const closed = isClosed(booking.status);
  const assigned = data.providers.find((p) => p.id === booking.provider_id);
  const choices = data.providers.filter(
    (p) => p.category_slug === booking.category_slug && p.approval === "approved" && p.available,
  );

  const assign = async (providerId: string) => {
    if (await run(() => setStatus(booking.id, "assigned", providerId), "Provider assigned")) {
      setChanging(false);
      setAdding(false);
    }
  };

  if (assigned && !changing)
    return (
      <section className="panel">
        <h3>Assigned to</h3>
        <p className="who">
          {assigned.business_name}
          <span>{assigned.phone}</span>
        </p>
        <Contact phone={assigned.phone} text={jobMessage(booking, assigned)} />
        <p className="hint">WhatsApp opens with the job details ready to send.</p>
        {!closed && (
          <button type="button" className="link" onClick={() => setChanging(true)}>
            Change provider
          </button>
        )}
      </section>
    );

  if (closed) return null;

  return (
    <section className="panel">
      <h3>Assign to</h3>
      {choices.map((p) => (
        <div className="choice" key={p.id}>
          <span>
            <strong>{p.business_name}</strong>
            <small>{p.bio || p.phone}</small>
          </span>
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy || p.id === booking.provider_id}
            onClick={() => void assign(p.id)}
          >
            {p.id === booking.provider_id ? "Assigned" : "Assign"}
          </button>
        </div>
      ))}
      {!choices.length && !adding && (
        <p className="hint">No provider for {serviceName(booking.category_slug)} yet.</p>
      )}
      {adding ? (
        <ProviderForm
          category={booking.category_slug}
          onSaved={(providerId) => void assign(providerId)}
        />
      ) : (
        <button type="button" className="btn btn-quiet btn-wide" onClick={() => setAdding(true)}>
          <Plus size={18} aria-hidden="true" /> Add a new provider
        </button>
      )}
    </section>
  );
}

const amount = (value: string) => (value.trim() === "" ? null : Number(value));

function Money({ booking }: { booking: BookingRow }) {
  const { data, run, busy } = useStore();
  const saved = data.accounts.get(booking.id);
  const [quote, setQuote] = useState(saved?.provider_quote?.toString() ?? "");
  const [commission, setCommission] = useState(saved?.commission?.toString() ?? "");
  const [note, setNote] = useState(saved?.note ?? "");
  const received = saved?.commission_received ?? false;
  const usual = Math.round(Number(quote) * data.commissionRate) / 100;

  const save = (changes: Partial<Account>, done: string) =>
    run(
      () =>
        saveAccount({
          booking_id: booking.id,
          provider_quote: amount(quote),
          commission: amount(commission),
          commission_received: received,
          note: note.trim(),
          ...changes,
        }),
      done,
    );

  return (
    <form
      className="panel stack"
      onSubmit={(e) => {
        e.preventDefault();
        void save({}, "Amounts saved");
      }}
    >
      <h3>Quote and commission</h3>
      <div className="pair">
        <Field label="Their quote (₹)">
          <input
            inputMode="decimal"
            type="number"
            min="0"
            step="any"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
          />
        </Field>
        <Field label="Our commission (₹)">
          <input
            inputMode="decimal"
            type="number"
            min="0"
            step="any"
            value={commission}
            onChange={(e) => setCommission(e.target.value)}
          />
        </Field>
      </div>
      {usual > 0 && commission === "" && (
        <button type="button" className="link" onClick={() => setCommission(String(usual))}>
          Use {data.commissionRate}%: {rupees(usual)}
        </button>
      )}
      <Field label="Office note">
        <textarea
          rows={2}
          maxLength={1000}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </Field>
      <button className="btn btn-primary btn-wide" disabled={busy}>
        Save amounts
      </button>
      <label className="switch">
        <input
          type="checkbox"
          checked={received}
          disabled={busy || commission === ""}
          onChange={(e) =>
            void save(
              { commission_received: e.target.checked },
              e.target.checked ? "Commission received" : "Marked as not received",
            )
          }
        />
        Commission received
      </label>
    </form>
  );
}

function Actions({ booking }: { booking: BookingRow }) {
  const { run, busy } = useStore();
  if (isClosed(booking.status)) return null;
  const change = (status: BookingRow["status"], done: string) =>
    void run(() => setStatus(booking.id, status), done);

  return (
    <section className="actions">
      {booking.provider_id && booking.status !== "in_progress" && (
        <button
          type="button"
          className="btn btn-wide"
          disabled={busy}
          onClick={() => change("in_progress", "Job started")}
        >
          Mark in progress
        </button>
      )}
      {booking.provider_id && (
        <button
          type="button"
          className="btn btn-done btn-wide"
          disabled={busy}
          onClick={() => change("completed", "Job completed")}
        >
          Mark completed
        </button>
      )}
      <ConfirmButton
        label="Cancel booking"
        confirm="Tap again to cancel it"
        disabled={busy}
        onConfirm={() => change("cancelled", "Booking cancelled")}
      />
      {booking.status === "pending" && (
        <ConfirmButton
          label="Reject"
          confirm="Tap again to reject"
          disabled={busy}
          onConfirm={() => change("rejected", "Booking rejected")}
        />
      )}
    </section>
  );
}

function Messages({ booking }: { booking: BookingRow }) {
  const { userId, run, busy } = useStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");

  const load = useCallback(() => {
    loadMessages(booking.id)
      .then(setMessages)
      .catch(() => {});
  }, [booking.id]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 15_000);
    return () => clearInterval(timer);
  }, [load]);

  return (
    <section className="panel">
      <h3>Website messages</h3>
      {messages.map((m) => (
        <p key={m.id} className={m.sender_id === booking.customer_id ? "msg" : "msg msg-ours"}>
          {m.body}
        </p>
      ))}
      {!messages.length && <p className="hint">No messages from this customer.</p>}
      <form
        className="reply"
        onSubmit={async (e) => {
          e.preventDefault();
          const body = text.trim();
          if (!body) return;
          if (await run(() => sendMessage(booking.id, userId, body))) {
            setText("");
            load();
          }
        }}
      >
        <input
          aria-label="Reply"
          placeholder="Reply on the website"
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn btn-primary" aria-label="Send reply" disabled={busy}>
          <Send size={18} />
        </button>
      </form>
    </section>
  );
}
