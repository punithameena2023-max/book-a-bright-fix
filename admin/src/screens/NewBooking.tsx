// A booking taken over the phone or at the counter.
import { useRef, useState } from "react";
import { categories, categoryFor } from "../../../src/lib/catalog";
import { normaliseMobile } from "../../../src/lib/mobile-login";
import { createBooking } from "../data";
import { dialable } from "../format";
import { Field, Header, useStore } from "../ui";

// The next half hour, with its own date: late at night that is already tomorrow.
function nextSlot() {
  const half = 30 * 60_000;
  const at = new Date(Math.ceil((Date.now() + half / 2) / half) * half);
  const two = (n: number) => String(n).padStart(2, "0");
  return {
    date: `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`,
    time: `${two(at.getHours())}:${two(at.getMinutes())}`,
  };
}

export function NewBooking() {
  const { data, run, busy } = useStore();
  const requestKey = useRef(crypto.randomUUID());
  const [slot] = useState(nextSlot);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [slug, setSlug] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const category = slug ? categoryFor(slug) : undefined;

  // Someone who has booked before: offer their name and address.
  const digits = normaliseMobile(phone);
  const before = digits
    ? (data.bookings.find((b) => dialable(b.phone) === digits) ??
      data.profiles
        .filter((p) => p.phone && dialable(p.phone) === digits)
        .map((p) => ({ customer_name: p.full_name, pickup: p.address }))[0])
    : undefined;

  const toggle = (option: string) =>
    setChosen((now) =>
      now.includes(option)
        ? now.filter((o) => o !== option)
        : category?.multi
          ? [...now, option]
          : [option],
    );

  return (
    <>
      <Header title="New booking" back />
      <main className="page">
        <form
          className="stack"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            const text = (field: string) => String(form.get(field) ?? "").trim();
            let id = "";
            const saved = await run(async () => {
              if (!digits) throw new Error("Enter the customer's 10-digit mobile number.");
              if (!chosen.length) throw new Error("Choose what they need.");
              const booking = await createBooking({
                category_slug: slug,
                service_option: chosen.join(", "),
                customer_name: name,
                phone: `+${digits}`,
                pickup: place,
                drop_location: text("drop_location"),
                details: Object.fromEntries(
                  (category?.extras ?? [])
                    .map((f) => [f.name, text(`extra_${f.name}`)])
                    .filter(([, value]) => value),
                ),
                service_date: text("service_date"),
                pickup_time: text("pickup_time"),
                requirements: text("requirements"),
                request_key: requestKey.current,
              });
              id = booking.id;
            }, "Booking saved");
            // Replace this form in the history, so Back returns to the list.
            if (saved) location.replace(`#/b/${id}`);
          }}
        >
          <Field label="Customer mobile">
            <input
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              autoFocus
            />
          </Field>
          {before && before.customer_name !== name && (
            <button
              type="button"
              className="suggest"
              onClick={() => {
                setName(before.customer_name);
                setPlace(before.pickup);
              }}
            >
              Booked before: use <strong>{before.customer_name}</strong>
            </button>
          )}
          <Field label="Customer name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength={2}
              maxLength={100}
              required
            />
          </Field>
          <Field label="Service">
            <select
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setChosen([]);
              }}
              required
            >
              <option value="" disabled>
                Choose a service
              </option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          {category && (
            <fieldset key={category.slug}>
              <legend>{category.optionLabel}</legend>
              {category.groups.map((group) => (
                <div key={group.label}>
                  {category.groups.length > 1 && <p className="hint">{group.label}</p>}
                  <div className="chips">
                    {group.options.map((option) => (
                      <button
                        type="button"
                        key={option}
                        aria-pressed={chosen.includes(option)}
                        onClick={() => toggle(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>
          )}
          <Field label={category?.locationLabel ?? "Place"}>
            <input
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              minLength={3}
              maxLength={500}
              required
            />
          </Field>
          {category?.dropLabel && (
            <Field label={category.dropLabel}>
              <input name="drop_location" maxLength={500} />
            </Field>
          )}
          {category?.extras.map((f) => (
            <Field key={`${category.slug}-${f.name}`} label={f.label}>
              {f.type === "select" ? (
                <select name={`extra_${f.name}`} defaultValue="">
                  <option value="">Not said</option>
                  {f.options?.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  name={`extra_${f.name}`}
                  inputMode={f.type === "number" ? "numeric" : "text"}
                  maxLength={500}
                />
              )}
            </Field>
          ))}
          <div className="pair">
            <Field label="Date">
              <input type="date" name="service_date" defaultValue={slot.date} required />
            </Field>
            <Field label="Time">
              <input type="time" name="pickup_time" defaultValue={slot.time} required />
            </Field>
          </div>
          <Field label="Notes">
            <textarea name="requirements" rows={3} maxLength={2000} />
          </Field>
          <button className="btn btn-primary btn-wide" disabled={busy}>
            Save booking
          </button>
        </form>
      </main>
    </>
  );
}
