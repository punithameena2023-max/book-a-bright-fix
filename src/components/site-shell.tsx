import { useState } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, X, UserRound, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./marketplace";
import { AnnouncementBar, SocialLinks } from "./business-sections";
import { business } from "@/lib/business";
import { useLanguage, useT } from "@/lib/i18n";
import { useAccount } from "@/lib/session";
import { supabase } from "@/integrations/supabase/client";
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const t = useT();
  const { lang, setLang } = useLanguage();
  const { user } = useAccount();
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nav = [
    { to: "/" as const, name: "Home" },
    { to: "/services" as const, name: "Services" },
    { to: "/how-it-works" as const, name: "How It Works" },
    { to: "/about" as const, name: "About" },
    { to: "/contact" as const, name: "Contact" },
  ];
  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    setOpen(false);
    await router.navigate({ to: "/auth", search: { mode: "login" }, replace: true });
  }
  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="container-site flex items-center justify-between gap-6">
          <Brand />
          <nav className="desktop-nav flex items-center gap-8" aria-label="Main navigation">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                {...(item.to === "/services" ? { search: { q: "" } } : {})}
                className={`nav-link ${pathname === item.to ? "active" : ""}`}
              >
                {t(item.name)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="lang-toggle"
              lang={lang === "en" ? "ta" : "en"}
              onClick={() => setLang(lang === "en" ? "ta" : "en")}
              aria-label={lang === "en" ? "தமிழில் படிக்க" : "Read in English"}
            >
              {lang === "en" ? "தமிழ்" : "English"}
            </button>
            <div className="header-account flex items-center gap-3">
              {user ? (
                <>
                  <Button asChild variant="ghost">
                    <Link to="/dashboard">
                      <UserRound />
                      {t("My account")}
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Sign out"
                    aria-label="Sign out"
                    onClick={signOut}
                  >
                    <LogOut />
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" asChild>
                    <Link to="/auth" search={{ mode: "login" }}>
                      {t("Log in")}
                    </Link>
                  </Button>
                  <Button asChild className="h-10 px-5">
                    <Link to="/auth" search={{ mode: "signup" }}>
                      {t("Sign up")}
                    </Link>
                  </Button>
                </>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-nav"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              {...(item.to === "/services" ? { search: { q: "" } } : {})}
              onClick={() => setOpen(false)}
              className={`nav-link ${pathname === item.to ? "active" : ""}`}
            >
              {t(item.name)}
            </Link>
          ))}
          <div className="btn-row">
          <Button asChild>
            <Link
              to={user ? "/dashboard" : "/auth"}
              {...(!user ? { search: { mode: "login" as const } } : {})}
              onClick={() => setOpen(false)}
            >
              {t(user ? "My account" : "Log in / Sign up")}
            </Link>
          </Button>
          {user && (
            <Button variant="outline" onClick={signOut}>
              {t("Sign out")}
            </Button>
          )}
          </div>
        </nav>
      )}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <div className="container-site">
          <div className="footer-grid">
            <div>
              <div style={{ color: "var(--on-photo)" }}>
                <Brand />
              </div>
              <p className="mt-5 max-w-72 text-[15px] leading-7">
                {t("Local services for Aruppukkottai, booked from one page and confirmed by our team.")}
              </p>
              <p className="mt-5 text-[15px] leading-7">
                <a href={business.phoneHref}>{business.phone}</a>
                <br />
                {business.email && (
                  <>
                    <a href={`mailto:${business.email}`}>{business.email}</a>
                    <br />
                  </>
                )}
                {business.address || t("Aruppukkottai, Tamil Nadu")}
                {business.hours && (
                  <>
                    <br />
                    {business.hours}
                  </>
                )}
              </p>
              <SocialLinks className="mt-5" />
            </div>
            <div>
              <h4>{t("Explore")}</h4>
              <div className="footer-links">
                <Link to="/services" search={{ q: "" }}>
                  {t("All services")}
                </Link>
                <Link to="/how-it-works">{t("How it works")}</Link>
                <Link to="/tips">{t("Guides")}</Link>
                <Link to="/about">{t("About")}</Link>
                <Link to="/provider">{t("Become a provider")}</Link>
              </div>
            </div>
            <div>
              <h4>{t("Help")}</h4>
              <div className="footer-links">
                <Link to="/contact">{t("Contact")}</Link>
                <Link to="/faq">{t("FAQ")}</Link>
                <Link to="/dashboard">{t("My bookings")}</Link>
                <Link to="/admin">{t("Business dashboard")}</Link>
              </div>
            </div>
            <div>
              <h4>{t("Legal")}</h4>
              <div className="footer-links">
                <Link to="/privacy">{t("Privacy policy")}</Link>
                <Link to="/terms">{t("Terms & conditions")}</Link>
              </div>
            </div>
          </div>
          <div className="footer-wordmark" aria-hidden="true">
            Quick Service
          </div>
        </div>
        <div style={{ background: "var(--ink)", position: "relative" }}>
          <div className="container-site footer-bottom">
            <span>© {new Date().getFullYear()} Quick Service. All rights reserved.</span>
            {business.credentials.map((item) => (
              <span key={item.label}>
                {item.label}: {item.value}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
