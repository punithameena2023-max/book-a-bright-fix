import { useState } from "react";
import { indiaToday } from "../../../src/lib/validation";
import { saveAccount } from "../data";
import { day, rupees, serviceName } from "../format";
import { Empty, Header, go, useStore } from "../ui";

/** "2027-01" for this month, one month back for last month. */
function month(back: number) {
  const [year = 0, value = 0] = indiaToday().split("-").map(Number);
  const at = new Date(Date.UTC(year, value - 1 - back, 1));
  return at.toISOString().slice(0, 7);
}

const PERIODS = [
  { label: "This month", prefix: () => month(0) },
  { label: "Last month", prefix: () => month(1) },
  { label: "All", prefix: () => "" },
];

export function Money() {
  const { data, run, busy } = useStore();
  const [period, setPeriod] = useState(0);
  const prefix = PERIODS[period]!.prefix();
  const completed = data.bookings.filter((b) => b.status === "completed");
  const done = completed.filter((b) => b.service_date.startsWith(prefix));
  const sum = (pick: (id: string) => number) => done.reduce((total, b) => total + pick(b.id), 0);
  const quoted = sum((id) => data.accounts.get(id)?.provider_quote ?? 0);
  const commission = sum((id) => data.accounts.get(id)?.commission ?? 0);
  const collected = sum((id) => {
    const a = data.accounts.get(id);
    return a?.commission_received ? (a.commission ?? 0) : 0;
  });

  // Money still owed and jobs never priced are listed whatever month is chosen.
  const owed = completed.filter((b) => {
    const a = data.accounts.get(b.id);
    return a?.commission && !a.commission_received;
  });
  const unpriced = completed.filter((b) => data.accounts.get(b.id)?.commission == null);

  const row = (id: string) => {
    const b = completed.find((x) => x.id === id)!;
    const provider = data.providers.find((p) => p.id === b.provider_id);
    return (
      <button type="button" className="row-main" onClick={() => go(`/b/${b.id}`)}>
        <strong>{provider?.business_name ?? b.customer_name}</strong>
        <small>
          {serviceName(b.category_slug)} · {day(b.service_date)} · {b.customer_name}
        </small>
      </button>
    );
  };

  return (
    <>
      <Header title="Money" />
      <div className="tabs" role="tablist">
        {PERIODS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            role="tab"
            aria-selected={period === i}
            onClick={() => setPeriod(i)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <main className="page">
        <section className="total">
          <span>Our commission</span>
          <strong>{rupees(commission)}</strong>
          <dl>
            <div>
              <dt>Received</dt>
              <dd>{rupees(collected)}</dd>
            </div>
            <div>
              <dt>Still to get</dt>
              <dd>{rupees(commission - collected)}</dd>
            </div>
            <div>
              <dt>Jobs done</dt>
              <dd>{done.length}</dd>
            </div>
            <div>
              <dt>Quoted to us</dt>
              <dd>{rupees(quoted)}</dd>
            </div>
          </dl>
        </section>

        <h2 className="heading">To collect</h2>
        {owed.map((b) => {
          const account = data.accounts.get(b.id)!;
          return (
            <div className="row" key={b.id}>
              {row(b.id)}
              <button
                type="button"
                className="btn btn-done"
                disabled={busy}
                onClick={() =>
                  void run(
                    () => saveAccount({ ...account, commission_received: true }),
                    "Commission received",
                  )
                }
              >
                Got {rupees(account.commission!)}
              </button>
            </div>
          );
        })}
        {!owed.length && <Empty>Nothing waiting to be collected.</Empty>}

        {unpriced.length > 0 && (
          <>
            <h2 className="heading">Amounts not noted</h2>
            {unpriced.map((b) => (
              <div className="row" key={b.id}>
                {row(b.id)}
              </div>
            ))}
          </>
        )}
      </main>
    </>
  );
}
