import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/marketplace";
import { PageTitle } from "@/components/layout/page-hero";
import { pageHead } from "@/lib/catalog";
import { errorMessage } from "@/lib/validation";
import { supabase } from "@/integrations/supabase/client";
import { useT } from "@/lib/i18n";
import { business } from "@/lib/business";
export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead(
      "Reset Your Password",
      "Securely set a new password for your Quick Service account.",
      undefined,
      undefined,
      true,
    ),
  component: Reset,
});
function Reset() {
  const [recovery, setRecovery] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const t = useT();
  useEffect(() => {
    setRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery");
  }, []);
  return (
    <>
      <PageTitle title="A fresh start for your account." kicker="RESET PASSWORD" compact />
      <section className="section">
        <div className="container-site">
          <div className="form-panel max-w-md mx-auto">
            {recovery === null ? (
              <p>{t("Checking your reset link…")}</p>
            ) : !recovery ? (
              <>
                <p className="text-sm text-muted-foreground leading-7">
                  {t(
                    "Open this page using the password reset link in your email. The link may have expired or already been used.",
                  )}
                </p>
                <Button asChild className="mt-6">
                  <Link to="/auth" search={{ mode: business.passwordReset ? "forgot" : "login" }}>
                    {t(business.passwordReset ? "Request a new link" : "Back to log in")}
                  </Link>
                </Button>
              </>
            ) : (
              <form
                className="space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setBusy(true);
                  setError("");
                  try {
                    const form = new FormData(e.currentTarget);
                    const password = z
                      .string()
                      .min(8, "Use at least 8 characters.")
                      .max(128)
                      .parse(form.get("password"));
                    if (password !== form.get("confirm"))
                      throw new Error("The passwords do not match.");
                    const { error } = await supabase.auth.updateUser({ password });
                    if (error) throw error;
                    await navigate({ to: "/dashboard", replace: true });
                  } catch (err) {
                    setError(errorMessage(err));
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <h2 className="text-xl font-bold">{t("Choose your new password")}</h2>
                <Field
                  label="New password"
                  name="password"
                  type="password"
                  required
                  maxLength={128}
                />
                <Field
                  label="Confirm password"
                  name="confirm"
                  type="password"
                  required
                  maxLength={128}
                />
                {error && (
                  <div role="alert" className="alert-error">
                    {t(error)}
                  </div>
                )}
                <Button disabled={busy} type="submit">
                  {t(busy ? "Updating…" : "Update password")}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
