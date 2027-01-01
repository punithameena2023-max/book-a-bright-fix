import { useEffect, useState } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  MessageCircle,
  Phone,
  UserRound,
} from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Brand } from "@/components/marketplace";
import { ScrollProgress } from "./scroll-progress";
import { categories } from "@/lib/catalog";
import { business } from "@/lib/business";
import { useLanguage, useT } from "@/lib/i18n";
import { useAccount } from "@/lib/session";
import { supabase } from "@/integrations/supabase/client";

/** Home and Services lead; these follow them. */
const PAGES = [
  { to: "/contact", name: "Contact" },
  { to: "/how-it-works", name: "How It Works" },
  { to: "/about", name: "About" },
] as const;

/** The signboard bar across the top, with a progress line that follows the scroll. */
export function SiteHeader() {
  const t = useT();
  const { lang, setLang } = useLanguage();
  const { user } = useAccount();
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [sheetOpen, setSheetOpen] = useState(false);
  const [menu, setMenu] = useState("");

  // Any navigation closes both menus.
  useEffect(() => {
    setSheetOpen(false);
    setMenu("");
  }, [pathname]);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    setSheetOpen(false);
    await router.navigate({ to: "/auth", search: { mode: "login" }, replace: true });
  }

  return (
    <header className="site-header">
      <div className="nav-bar">
        <Brand />

        <NavigationMenu.Root
          className="nav-menu"
          aria-label="Main navigation"
          value={menu}
          onValueChange={setMenu}
        >
          <NavigationMenu.List className="nav-list">
            <NavigationMenu.Item>
              <NavigationMenu.Link asChild>
                <Link to="/" className="nav-item" data-current={pathname === "/"}>
                  {t("Home")}
                </Link>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item value="services">
              <NavigationMenu.Trigger
                className="nav-item"
                data-current={pathname.startsWith("/services")}
              >
                {t("Services")}
                <ChevronDown className="nav-caret" size={16} aria-hidden="true" />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="mega">
                <ul className="mega-grid">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <NavigationMenu.Link asChild>
                        <Link
                          to="/services/$category"
                          params={{ category: category.slug }}
                          className="mega-link"
                        >
                          <img src={category.image} alt="" width={64} height={48} loading="lazy" />
                          <span>
                            <strong>{t(category.name)}</strong>
                            <small>{t(category.description)}</small>
                          </span>
                        </Link>
                      </NavigationMenu.Link>
                    </li>
                  ))}
                </ul>
                <div className="mega-foot">
                  <NavigationMenu.Link asChild>
                    <Link to="/services" search={{ q: "" }} className="mega-all">
                      {t("Browse all services")}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </NavigationMenu.Link>
                  <a href={business.phoneHref}>
                    <Phone size={16} aria-hidden="true" />
                    {t("Prefer to talk? Call")} {business.phone}
                  </a>
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            {PAGES.map((page) => (
              <NavigationMenu.Item key={page.to}>
                <NavigationMenu.Link asChild>
                  <Link to={page.to} className="nav-item" data-current={pathname === page.to}>
                    {t(page.name)}
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-item nav-lang"
            lang={lang === "en" ? "ta" : "en"}
            onClick={() => setLang(lang === "en" ? "ta" : "en")}
            aria-label={lang === "en" ? "தமிழில் படிக்க" : "Read in English"}
          >
            <Globe size={16} aria-hidden="true" />
            {lang === "en" ? "தமிழ்" : "English"}
          </button>
          {user ? (
            <>
              <Link to="/dashboard" className="nav-item nav-desktop">
                <UserRound size={16} aria-hidden="true" />
                {t("My account")}
              </Link>
              <button
                type="button"
                className="nav-item nav-desktop"
                title={t("Sign out")}
                aria-label={t("Sign out")}
                onClick={signOut}
              >
                <LogOut size={16} aria-hidden="true" />
              </button>
            </>
          ) : (
            <Link to="/auth" search={{ mode: "login" }} className="nav-item nav-desktop">
              {t("Log in")}
            </Link>
          )}
          {/* Phones and narrow screens: the account stays in the bar, not only in the menu */}
          <Link
            to={user ? "/dashboard" : "/auth"}
            {...(!user ? { search: { mode: "login" as const } } : {})}
            className="nav-login"
          >
            <UserRound size={16} aria-hidden="true" />
            {t(user ? "Account" : "Login")}
          </Link>
          <Link to="/services" search={{ q: "" }} className="nav-cta">
            {t("Book a service")}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger className="nav-item nav-burger" aria-label="Open menu">
              <Menu size={22} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="nav-sheet" aria-describedby={undefined}>
              <SheetTitle className="nav-sheet-title">{t("Menu")}</SheetTitle>
              <nav className="nav-sheet-pages" aria-label="Mobile navigation">
                {[{ to: "/", name: "Home" }, { to: "/services", name: "Services" }, ...PAGES].map(
                  (page) => (
                    <Link
                      key={page.to}
                      to={page.to}
                      {...(page.to === "/services" ? { search: { q: "" } } : {})}
                      onClick={() => setSheetOpen(false)}
                    >
                      {t(page.name)}
                    </Link>
                  ),
                )}
              </nav>
              <ul className="nav-sheet-services">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      to="/services/$category"
                      params={{ category: category.slug }}
                      onClick={() => setSheetOpen(false)}
                    >
                      <img src={category.image} alt="" width={160} height={90} loading="lazy" />
                      <span>{t(category.name)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="nav-sheet-actions">
                <Link
                  to={user ? "/dashboard" : "/auth"}
                  {...(!user ? { search: { mode: "login" as const } } : {})}
                  className="nav-cta"
                  onClick={() => setSheetOpen(false)}
                >
                  {t(user ? "My account" : "Log in / Sign up")}
                </Link>
                {user && (
                  <button type="button" className="nav-outline" onClick={signOut}>
                    {t("Sign out")}
                  </button>
                )}
                <a className="nav-outline" href={business.phoneHref}>
                  <Phone size={16} aria-hidden="true" />
                  {t("Call")}
                </a>
                <a
                  className="nav-outline"
                  href={business.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
