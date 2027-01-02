import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Smartphone,
  User,
  type LucideIcon,
} from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { loginEmail } from "@/lib/mobile-login";
import { registerWithMobile } from "@/lib/marketplace.functions";
import { pageHead } from "@/lib/catalog";
import { emailSchema, errorMessage } from "@/lib/validation";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/lib/session";
import { OutageNotice } from "@/components/layout/outage-notice";
import { useBackendDown } from "@/lib/backend";
import { useLanguage, useT } from "@/lib/i18n";
import { business } from "@/lib/business";
export const Route = createFileRoute("/auth")({
  validateSearch: z.object({
    mode: z.enum(["login", "signup", "forgot"]).optional().default("login"),
  }),
  head: () =>
    pageHead(
      "Your Quick Service Account",
      "Sign in or register to book local services, save your details and track requests.",
      undefined,
      undefined,
      true,
    ),
  component: Auth,
});
const PERKS = [
  { Icon: CalendarCheck, text: "Book a service in a few taps" },
  { Icon: ClipboardList, text: "Follow the status of your request" },
  { Icon: MessageSquare, text: "Message our team from your account" },
];

function AuthField({
  label,
  name,
  Icon,
  type = "text",
  maxLength = 100,
  autoComplete,
  aside,
}: {
  label: string;
  name: string;
  Icon: LucideIcon;
  type?: "text" | "email" | "tel" | "password";
  maxLength?: number;
  autoComplete: string;
  aside?: React.ReactNode;
}) {
  const t = useT();
  const [shown, setShown] = useState(false);
  const password = type === "password";
  return (
    <div className="field">
      <div className="auth-label">
        <label htmlFor={name}>
          {t(label)}
          <span className="text-primary"> *</span>
        </label>
        {aside}
      </div>
      <div className="auth-input">
        <Icon size={18} aria-hidden="true" />
        <input
          id={name}
          name={name}
          type={password && shown ? "text" : type}
          required
          maxLength={maxLength}
          autoComplete={autoComplete}
          data-toggle={password}
        />
        {password && (
          <button
            type="button"
            className="auth-eye"
            aria-label={t(shown ? "Hide password" : "Show password")}
            aria-pressed={shown}
            onClick={() => setShown(!shown)}
          >
            {shown ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
    </div>
  );
}

function Auth() {
  const search = Route.useSearch();
  const mode = search.mode === "forgot" && !business.passwordReset ? "login" : search.mode;
  const t = useT();
  const register = useServerFn(registerWithMobile);
  const { lang } = useLanguage();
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
  const title =
    mode === "signup"
      ? "A little help starts here."
      : mode === "forgot"
        ? "Let’s get you back in."
        : "Welcome back to your neighbourhood.";
  return (
    <section className="auth tiles">
      <div className="container-site">
        {down && (
          <OutageNotice
            className="mx-auto mb-6 max-w-[1040px]"
            message="Log in and sign up will not work right now. To book, call or message us."
          />
        )}
        <div className="auth-card mx-auto">
          <div className="auth-side">
            <div className="auth-side-text">
              <p className="page-board-other" lang={lang === "ta" ? "en" : "ta"}>
                {lang === "ta" ? "Aruppukottai" : "அருப்புக்கோட்டை"}
              </p>
              <h1>{t(title)}</h1>
              <p>
                {t(
                  mode === "signup"
                    ? "Create your account to book services and keep your everyday plans in one place."
                    : "Your bookings, saved details and local help—all together.",
                )}
              </p>
              <ul>
                {PERKS.map(({ Icon, text }) => (
                  <li key={text}>
                    <Icon size={18} aria-hidden="true" />
                    {t(text)}
                  </li>
                ))}
              </ul>
            </div>
            <span className="kolam" aria-hidden="true" />
            <img
              className="auth-scene"
              src="/images/street/scene.webp"
              alt=""
              width={1344}
              height={576}
            />
          </div>

          <div className="auth-form">
            {mode !== "forgot" && (
              <nav className="auth-tabs" aria-label={t("Log in")}>
                <Link
                  to="/auth"
                  search={{ mode: "login" }}
                  aria-current={mode === "login" ? "page" : undefined}
                >
                  {t("Log in")}
                </Link>
                <Link
                  to="/auth"
                  search={{ mode: "signup" }}
                  aria-current={mode === "signup" ? "page" : undefined}
                >
                  {t("Sign up")}
                </Link>
              </nav>
            )}
            <h2>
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
                    if (mode === "forgot") {
                      const email = emailSchema.parse(input["email"]);
                      const result = await supabase.auth.resetPasswordForEmail(email, {
                        redirectTo: `${window.location.origin}/reset-password`,
                      });
                      if (result.error) throw result.error;
                      setSuccess(
                        "If an account exists for this email, you’ll receive a password reset link. Check your inbox.",
                      );
                    } else {
                      const typed = String(input["mobile"] ?? "");
                      // Only new accounts must use a mobile number; older ones may type an email.
                      const email = loginEmail(typed);
                      if (!email || (mode === "signup" && typed.includes("@")))
                        throw new Error("Enter your 10-digit mobile number.");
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
                        await register({ data: { full_name, mobile: typed, password } });
                      }
                      const result = await supabase.auth.signInWithPassword({ email, password });
                      if (result.error)
                        throw new Error(
                          result.error.message === "Invalid login credentials"
                            ? "Wrong mobile number or password."
                            : result.error.message,
                        );
                      await navigate({ to: "/dashboard", replace: true });
                    }
                  } catch (err) {
                    setError(errorMessage(err));
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                {mode === "signup" && (
                  <AuthField label="Full name" name="full_name" Icon={User} autoComplete="name" />
                )}
                {mode === "forgot" ? (
                  <AuthField
                    label="Email address"
                    name="email"
                    Icon={Mail}
                    type="email"
                    maxLength={255}
                    autoComplete="email"
                  />
                ) : (
                  <AuthField
                    label="Mobile number"
                    name="mobile"
                    Icon={Smartphone}
                    type="tel"
                    maxLength={255}
                    autoComplete="username"
                  />
                )}
                {mode !== "forgot" && (
                  <>
                    <AuthField
                      key={mode}
                      label="Password"
                      name="password"
                      Icon={Lock}
                      type="password"
                      maxLength={128}
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                      aside={
                        business.passwordReset &&
                        mode === "login" && (
                          <Link to="/auth" search={{ mode: "forgot" }}>
                            {t("Forgot password?")}
                          </Link>
                        )
                      }
                    />
                    {mode === "signup" && (
                      <p className="text-xs text-muted-foreground">
                        {t("Use at least 8 characters.")}
                      </p>
                    )}
                  </>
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
                <Button disabled={busy || down} type="submit" className="w-full h-12 text-base">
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
            <p className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
              <Phone size={16} aria-hidden="true" />
              {t("Prefer to talk? Call")}
              <a className="text-link" href={business.phoneHref}>
                {business.phone}
              </a>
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
            <p className="text-[13px] text-muted-foreground mt-7 pt-5 border-t border-border leading-6">
              {t("No SMS code is needed. Keep your password safe, and call us if you forget it.")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
