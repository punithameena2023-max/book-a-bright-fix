import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { loginEmail } from "../../../src/lib/mobile-login";
import { unlockSound } from "../alerts";
import { db } from "../data";
import { Field } from "../ui";

export function Login({ notice }: { notice: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [shown, setShown] = useState(false);

  return (
    <main className="login">
      <img src="/icons/icon-192.png" alt="" width={88} height={88} />
      <h1>Quick Service Office</h1>
      <p>Bookings, providers and commission.</p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          unlockSound();
          const form = new FormData(e.currentTarget);
          const email = loginEmail(String(form.get("mobile")));
          if (!email) return setError("Enter your 10-digit mobile number.");
          setBusy(true);
          setError("");
          const result = await db.auth.signInWithPassword({
            email,
            password: String(form.get("password")),
          });
          setBusy(false);
          if (result.error)
            setError(
              result.error.message === "Invalid login credentials"
                ? "Wrong mobile number or password."
                : result.error.message,
            );
        }}
      >
        <Field label="Mobile number">
          <input name="mobile" inputMode="tel" autoComplete="username" required />
        </Field>
        <Field label="Password">
          <span className="password">
            <input
              name="password"
              type={shown ? "text" : "password"}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              aria-label={shown ? "Hide password" : "Show password"}
              onClick={() => setShown(!shown)}
            >
              {shown ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </span>
        </Field>
        {(error || notice) && (
          <p className="error" role="alert">
            {error || notice}
          </p>
        )}
        <button className="btn btn-primary btn-wide" disabled={busy}>
          {busy ? "Signing in…" : "Log in"}
        </button>
      </form>
    </main>
  );
}
