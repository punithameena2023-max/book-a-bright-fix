
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import {
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Phone } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { SessionContext } from "@/lib/session";
import { SiteShell } from "@/components/site-shell";
import { Toaster } from "@/components/ui/sonner";
import { AnalyticsConsent } from "@/components/business-sections";
import { LanguageProvider, useT } from "@/lib/i18n";
import { business, localBusinessJsonLd } from "@/lib/business";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

/* ==========================================
   FLOATING WHATSAPP & CALL BUTTONS
========================================== */

function FloatingContactButtons() {
  const t = useT();
  return (
    <div className="floating-contact-buttons">
      <a
        href="tel:+919080685844"
        className="floating-contact"
        aria-label="Call Quick Service"
      >
        <Phone size={18} strokeWidth={2.2} aria-hidden="true" />
        {t("Call")}
      </a>
      <a
        href="https://wa.me/919080685844"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact"
        aria-label="Chat with Quick Service on WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true">
          <path
            d="M16 2.5A13.45 13.45 0 0 0 4.45 22.85L2.7 29.3l6.6-1.73A13.5 13.5 0 1 0 16 2.5Z"
            fill="#25D366"
          />
          <path
            d="M23.45 19.15c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.52-.16-.74.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.35c.16.21 2.3 3.52 5.57 4.94.78.34 1.39.55 1.86.7.78.25 1.49.22 2.05.13.63-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.3-.21-.62-.38Z"
            fill="#ffffff"
          />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}

/* ==========================================
   NOT FOUND PAGE
========================================== */

function NotFoundComponent() {
  const t = useT();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          {t("Page not found")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("The page you're looking for doesn't exist or has been moved.")}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("Go home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   ERROR PAGE
========================================== */

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>

          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   ROOT ROUTE
========================================== */

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Quick Service — Local Services in Aruppukkottai" },
      {
        name: "description",
        content:
          "Your local services, just one click away. Book home services and taxi rides in Aruppukkottai.",
      },
      { name: "author", content: "Quick Service" },
      { property: "og:title", content: "Quick Service" },
      {
        property: "og:description",
        content: "Trusted local services in Aruppukkottai, Tamil Nadu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,650;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;600;700;800&display=swap",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd(business)) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

/* ==========================================
   ROOT SHELL
========================================== */

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/* ==========================================
   ROOT COMPONENT
========================================== */

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  // Existing Supabase authentication handling.
  useEffect(() => {
    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (active) {
        setUser(data.user);
        setReady(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (
        event !== "SIGNED_IN" &&
        event !== "SIGNED_OUT" &&
        event !== "USER_UPDATED"
      ) {
        return;
      }

      if (event === "SIGNED_OUT") {
        setUser(null);
        router.invalidate();
        return;
      }

      setTimeout(() => {
        supabase.auth.getUser().then(({ data }) => {
          if (active) {
            setUser(data.user);
            router.invalidate();
            queryClient.invalidateQueries();
          }
        });
      }, 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router, queryClient]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="app-content">
        <QueryClientProvider client={queryClient}>
          <SessionContext.Provider value={{ user, ready }}>
            <LanguageProvider>
              <SiteShell>
                <Outlet />
              </SiteShell>

              <Toaster />
              <FloatingContactButtons />
              <AnalyticsConsent />
            </LanguageProvider>
          </SessionContext.Provider>
        </QueryClientProvider>
      </div>
    </>
  );
}
