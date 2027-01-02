import { categories } from "../../../src/lib/catalog";
import { normaliseMobile } from "../../../src/lib/mobile-login";
import { saveProvider, type Provider } from "../data";
import { Field, useStore } from "../ui";

export function ProviderForm({
  provider,
  category,
  onSaved,
}: {
  provider?: Provider | undefined;
  category?: string | undefined;
  onSaved: (id: string) => void;
}) {
  const { run, busy } = useStore();

  return (
    <form
      className="stack"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const text = (name: string) => String(form.get(name) ?? "").trim();
        const mobile = normaliseMobile(text("phone"));
        let id = "";
        const saved = await run(async () => {
          if (!mobile) throw new Error("Enter a 10-digit mobile number.");
          id = await saveProvider(
            {
              business_name: text("business_name"),
              category_slug: text("category_slug"),
              phone: `+${mobile}`,
              city: text("city") || "Aruppukottai",
              bio: text("bio"),
              approval: provider?.approval ?? "approved",
              available: provider?.available ?? true,
            },
            provider?.id,
          );
        }, "Provider saved");
        if (saved) onSaved(id);
      }}
    >
      <Field label="Name or business">
        <input
          name="business_name"
          defaultValue={provider?.business_name}
          minLength={2}
          maxLength={100}
          required
        />
      </Field>
      <Field label="Mobile number">
        <input name="phone" inputMode="tel" defaultValue={provider?.phone} required />
      </Field>
      <Field label="Service">
        <select
          name="category_slug"
          defaultValue={provider?.category_slug ?? category ?? ""}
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
      <Field label="Area">
        <input name="city" defaultValue={provider?.city ?? "Aruppukottai"} maxLength={100} />
      </Field>
      <Field label="Notes (vehicles, rates, timings)">
        <textarea name="bio" defaultValue={provider?.bio} maxLength={1000} rows={3} />
      </Field>
      <button className="btn btn-primary btn-wide" disabled={busy}>
        Save provider
      </button>
    </form>
  );
}
