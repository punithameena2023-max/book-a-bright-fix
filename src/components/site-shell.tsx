import { Link } from "@tanstack/react-router";
import { Brand } from "./marketplace";
import { AnnouncementBar, SocialLinks } from "./business-sections";
import { SiteHeader } from "./site-header";
import { CalmProvider, MotionToggle } from "./motion";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";
export function SiteShell({ children }: { children: React.ReactNode }) {
  const t = useT();
  return (
    <CalmProvider>
      <AnnouncementBar />
      <SiteHeader />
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
            <span lang="ta">அருப்புக்கோட்டை</span>
            <i />
            <span lang="en">Quick Service</span>
          </div>
        </div>
        <div style={{ background: "var(--ink)", position: "relative" }}>
          <div className="container-site footer-bottom">
            <span>© {new Date().getFullYear()} Quick Service. All rights reserved.</span>
            <MotionToggle />
            {business.credentials.map((item) => (
              <span key={item.label}>
                {item.label}: {item.value}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </CalmProvider>
  );
}
