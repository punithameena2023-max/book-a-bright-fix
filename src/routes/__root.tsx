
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
  useRef,
  useState,
  type ReactNode,
} from "react";
import { MessageCircle, Phone } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { SessionContext } from "@/lib/session";
import { SiteShell } from "@/components/site-shell";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

/* ==========================================
   ANIMATED PARTICLE NETWORK BACKGROUND
========================================== */

function ParticleNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (reducedMotion.matches) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;

    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }[] = [];

    const colors = [
      "45, 212, 191",
      "34, 211, 238",
      "59, 130, 246",
      "139, 92, 246",
    ];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;

      const particleCount = isMobile
        ? Math.min(30, Math.floor((width * height) / 22000))
        : Math.min(65, Math.floor((width * height) / 17000));

      particles = Array.from(
        { length: Math.max(particleCount, 15) },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: Math.random() * 1.8 + 1,
          alpha: Math.random() * 0.45 + 0.25,
        }),
      );
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1;
        }
      });

      const maxDistance = width < 768 ? 105 : 145;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];

          // Prevent undefined particle access
          if (!a || !b) continue;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity =
              (1 - distance / maxDistance) * 0.20;

            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);

            context.strokeStyle =
              `rgba(45, 212, 191, ${opacity})`;

            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      }

      particles.forEach((particle, index) => {
        const color = colors[index % colors.length];

        context.beginPath();
        context.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2,
        );

        context.fillStyle =
          `rgba(${color}, ${particle.alpha})`;

        context.shadowBlur = 10;
        context.shadowColor = `rgba(${color}, 0.7)`;
        context.fill();
        context.shadowBlur = 0;
      });

      animationFrame = window.requestAnimationFrame(draw);
    };

    resizeCanvas();
    draw();

    window.addEventListener("resize", resizeCanvas);

    const handleMotionChange = () => {
      window.cancelAnimationFrame(animationFrame);

      if (reducedMotion.matches) {
        context.clearRect(0, 0, width, height);
      } else {
        draw();
      }
    };

    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="particle-network-background"
    />
  );
}

/* ==========================================
   FLOATING WHATSAPP & CALL BUTTONS
========================================== */

function FloatingContactButtons() {
  return (
    <div className="floating-contact-buttons">
      <a
        href="https://wa.me/919345726439"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact whatsapp-float"
        aria-label="Chat with Quick Service on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={25} strokeWidth={2.2} />
      </a>

      <a
        href="tel:+919345726439"
        className="floating-contact call-float"
        aria-label="Call Quick Service"
        title="Call Quick Service"
      >
        <Phone size={24} strokeWidth={2.2} />
      </a>
    </div>
  );
}

/* ==========================================
   NOT FOUND PAGE
========================================== */

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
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
        href: "/favicon.ico",
        type: "image/x-icon",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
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

  // Scroll reveal animation.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    const observeElements = () => {
      document
        .querySelectorAll(".scroll-reveal, .scroll-reveal-stagger")
        .forEach((element) => observer.observe(element));
    };

    observeElements();

    const unsubscribe = router.subscribe("onResolved", () => {
      requestAnimationFrame(observeElements);
    });

    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [router]);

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
      <ParticleNetworkBackground />

      <div className="app-content">
        <QueryClientProvider client={queryClient}>
          <SessionContext.Provider value={{ user, ready }}>
            <SiteShell>
              <Outlet />
            </SiteShell>

            <Toaster />
            <FloatingContactButtons />
          </SessionContext.Provider>
        </QueryClientProvider>
      </div>
    </>
  );
}
