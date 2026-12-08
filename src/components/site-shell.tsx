import { useState } from "react";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, X, MapPin, ArrowRight, UserRound, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./marketplace";
import { useAccount } from "@/lib/session";
import { supabase } from "@/integrations/supabase/client";
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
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
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="header-account flex items-center gap-3">
              {user ? (
                <>
                  <Button asChild variant="ghost">
                    <Link to="/dashboard">
                      <UserRound />
                      My account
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
                      Log in
                    </Link>
                  </Button>
                  <Button asChild className="px-5 h-10">
                    <Link to="/auth" search={{ mode: "signup" }}>
                      Sign up
                      <ArrowRight size={15} />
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
        <nav
          className="border-b border-border bg-background px-6 py-4 flex flex-col gap-3"
          aria-label="Mobile navigation"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              {...(item.to === "/services" ? { search: { q: "" } } : {})}
              onClick={() => setOpen(false)}
              className="nav-link"
            >
              {item.name}
            </Link>
          ))}
          <Button asChild>
            <Link
              to={user ? "/dashboard" : "/auth"}
              {...(!user ? { search: { mode: "login" as const } } : {})}
              onClick={() => setOpen(false)}
            >
              {user ? "My account" : "Log in / Sign up"}
            </Link>
          </Button>
          {user && (
            <Button variant="outline" onClick={signOut}>
              Sign out
            </Button>
          )}
        </nav>
      )}
      <main>{children}</main>
      <footer className="footer">
        <div className="container-site">
          <div className="footer-grid">
            <div>
              <div className="text-on-photo">
                <Brand />
              </div>
              <p className="text-sm leading-7 mt-4 max-w-72">
                Your Local Services, Just One Click Away.
              </p>
              <p className="text-xs mt-3 leading-6 max-w-72">
                Connecting our community with the people who make everyday life easier.
              </p>
              <div className="flex gap-2 items-center text-xs mt-5">
                <MapPin size={15} />
                Aruppukkottai, Tamil Nadu, India
              </div>
            </div>
            <div>
              <h4>Explore</h4>
              <div className="footer-links">
                <Link to="/services" search={{ q: "" }}>
                  All services
                </Link>
                <Link to="/how-it-works">How it works</Link>
                <Link to="/about">About Quick Service</Link>
                <Link to="/provider">Become a provider</Link>
              </div>
            </div>
            <div>
              <h4>Here to help</h4>
              <div className="footer-links">
                <Link to="/contact">Contact us</Link>
                <Link to="/faq">Frequently asked questions</Link>
                <Link to="/dashboard">My bookings</Link>
                <Link to="/admin">Business dashboard</Link>
              </div>
            </div>
            <div>
              <h4>Made for your neighbourhood</h4>
              <p className="text-xs leading-6">
                Starting in Aruppukkottai.
                <br />
                Growing with our community.
              </p>
              <Button asChild variant="outline" className="mt-5">
                <Link to="/contact">
                  Get in touch
                  <ArrowUpRightSmall />
                </Link>
              </Button>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Quick Service. All rights reserved.</span>
            <div className="flex gap-6">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
function ArrowUpRightSmall() {
  return <ArrowRight size={14} />;
}
