import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import { ArrowRight, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, PageTitle } from "@/components/marketplace";
import { pageHead } from "@/lib/catalog";
import { emailSchema, errorMessage } from "@/lib/validation";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/lib/session";
import { OutageNotice } from "@/components/outage-notice";
import { useBackendDown } from "@/lib/backend";
import { useT } from "@/lib/i18n";
export const Route = createFileRoute("/auth")({
  validateSearch: z.object({
    mode: z.enum(["login", "signup", "forgot"]).optional().default("login"),
  }),
  head: () =>
    pageHead(
      "Your Quick Service Account",
      "Sign in or register to book local services, save your details and track requests.",
    ),
  component: Auth,
});
function Auth() {
  const { mode } = Route.useSearch();
  const t = useT();
  const down = useBackendDown();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { user, ready } = useAccount();
  const navigate = useNavigate();
  useEffect(() => {
    if (ready && user) navigate({ to: "/dashboard", replace: true });
  }, [ready, user, navigate]);
  useEffect(() => {
    setError("");
    setSuccess("");
  }, [mode]);
  return (
    <>
      <PageTitle
        title={
          mode === "signup"
            ? "A little help starts here."
            : mode === "forgot"
              ? "Let’s get you back in."
              : "Welcome back to your neighbourhood."
        }
        description={
          mode === "signup"
            ? "Create your account to book services and keep your everyday plans in one place."
            : "Your bookings, saved details and local help—all together."
        }
      />
      <section className="section bg-muted">
        <div className="container-site">
          {down && (
            <OutageNotice
              className="mx-auto mb-6 max-w-md"
              message="Log in and sign up will not work right now. To book, call or message us."
            />
          )}
          <div className="form-panel max-w-md mx-auto">
            <h2 className="text-2xl font-bold">
              {t(
                mode === "signup"
                  ? "Create your account"
                  : mode === "forgot"
                    ? "Reset your password"
                    : "Log in",
              )}
            </h2>
            {success ? (
              <div className="notice mt-6" role="status">
                <CheckCircle2 size={24} className="mb-3" />
                {t(success)}
              </div>
            ) : (
              <form
                className="space-y-5 mt-6"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (busy) return;
                  setBusy(true);
                  setError("");
                  try {
                    const input = Object.fromEntries(new FormData(e.currentTarget));
                    const email = emailSchema.parse(input["email"]);
                    if (mode === "forgot") {
                      const result = await supabase.auth.resetPasswordForEmail(email, {
                        redirectTo: `${window.location.origin}/reset-password`,
                      });
                      if (result.error) throw result.error;
                      setSuccess(
                        "If an account exists for this email, you’ll receive a password reset link. Check your inbox.",
                      );
                    } else {
                      const password = z
                        .string()
                        .min(8, "Use at least 8 characters.")
                        .max(128)
                        .parse(input["password"]);
                      if (mode === "signup") {
                        const full_name = z
                          .string()
                          .trim()
                          .min(2)
                          .max(100)
                          .parse(input["full_name"]);
                        const result = await supabase.auth.signUp({
                          email,
                          password,
                          options: { data: { full_name }, emailRedirectTo: window.location.origin },
                        });
                        if (result.error) throw result.error;
                        setSuccess(
                          "Check your email to confirm your account. Once confirmed, you can log in and book a service.",
                        );
                      } else {
                        const result = await supabase.auth.signInWithPassword({ email, password });
                        if (result.error) throw result.error;
                        await navigate({ to: "/dashboard", replace: true });
                      }
                    }
                  } catch (err) {
                    setError(errorMessage(err));
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                {mode === "signup" && (
                  <Field label="Full name" name="full_name" required autoComplete="name" />
                )}
                <Field
                  label="Email address"
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="email"
                />
                {mode !== "forgot" && (
                  <>
                    <Field
                      label="Password"
                      name="password"
                      type="password"
                      required
                      maxLength={128}
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                    />
                    {mode === "signup" && (
                      <p className="text-xs text-muted-foreground">{t("Use at least 8 characters.")}</p>
                    )}
                  </>
                )}
                {mode === "login" && (
                  <div className="text-right">
                    <Link to="/auth" search={{ mode: "forgot" }} className="text-xs text-primary">
                      {t("Forgot password?")}
                    </Link>
                  </div>
                )}
                {mode === "signup" && (
                  <p className="text-xs text-muted-foreground leading-6">
                    {t("By creating an account, you agree to our")}{" "}
                    <Link to="/terms" className="text-primary underline">
                      {t("Terms")}
                    </Link>{" "}
                    {t("and")}{" "}
                    <Link to="/privacy" className="text-primary underline">
                      {t("Privacy Policy")}
                    </Link>
                    .
                  </p>
                )}
                {error && (
                  <div className="alert-error" role="alert">
                    {t(error)}
                  </div>
                )}
                <Button disabled={busy || down} type="submit" className="w-full h-11">
                  {t(
                    busy
                      ? "Please wait…"
                      : mode === "signup"
                        ? "Create account"
                        : mode === "forgot"
                          ? "Send reset link"
                          : "Log in",
                  )}
                  {mode === "forgot" ? <Mail /> : <ArrowRight />}
                </Button>
              </form>
            )}
            <p className="text-sm text-muted-foreground mt-6 text-center">
              {t(mode === "signup" ? "Already part of the community?" : "New to Quick Service?")}{" "}
              <Link
                to="/auth"
                search={{ mode: mode === "signup" ? "login" : "signup" }}
                className="text-primary font-semibold"
              >
                {t(mode === "signup" ? "Log in" : "Sign up")}
              </Link>
            </p>
            {mode === "forgot" && (
              <Link
                to="/auth"
                search={{ mode: "login" }}
                className="block text-center text-primary text-sm mt-4"
              >
                {t("Back to log in")}
              </Link>
            )}
            <p className="text-[11px] text-muted-foreground mt-7 pt-5 border-t border-border leading-6">
              {t("Email sign-in is available. Mobile sign-in and SMS verification are not yet configured.")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
