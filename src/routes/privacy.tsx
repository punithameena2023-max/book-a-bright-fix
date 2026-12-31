import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/page-hero";
import { pageHead } from "@/lib/catalog";
import { useLanguage, useT } from "@/lib/i18n";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How Quick Service handles customer details, bookings and account information.",
      undefined,
      "/privacy",
    ),
  component: Privacy,
});
function Privacy() {
  const t = useT();
  const { lang } = useLanguage();
  return (
    <>
      <PageTitle title="Your privacy matters." kicker="PRIVACY POLICY" compact />
      <div className="container-site max-w-4xl py-12">
        <article className="prose-content paper">
          <p>
            {t(
              "Last updated: 8 December 2026. This policy describes the current Quick Service service in Aruppukottai, Tamil Nadu, India.",
            )}
          </p>
          <h2>{t("Information we collect")}</h2>
          <p>
            {t(
              "We collect account details, names, mobile numbers, email addresses, saved addresses, booking requirements, service dates, provider applications and messages you submit.",
            )}
          </p>
          <h2>{t("How we use your information")}</h2>
          <p>
            {t(
              "We use your information to manage your account, review service requests, assign providers and communicate about your booking. Assigned, approved providers may see the contact and location details needed for their job. Administrators can review requests and support messages.",
            )}
          </p>
          <h2>{t("Security and access")}</h2>
          <p>
            {t(
              "Customer bookings are limited to the customer, authorized administrators and the approved assigned provider. Personal profile data is not a public directory. Account authentication and data storage are handled through managed services.",
            )}
          </p>
          <h2>{t("Your choices")}</h2>
          <p>
            {t(
              "You can edit saved profile information in your account. For requests to access, correct or remove personal information, contact the Quick Service team. Some booking information may need to be retained where required to resolve a dispute or comply with law.",
            )}
          </p>
          <h2>{t("Sessions and notifications")}</h2>
          <p>
            {t(
              "Essential session storage keeps you signed in. Booking updates are available in your account. Email or SMS notifications are used only when configured, and we do not promise delivery through services that aren't connected.",
            )}
          </p>
          <h2>{t("Contact")}</h2>
          <p>
            {t("For privacy questions, use our")}{" "}
            <Link to="/contact" className="text-primary underline">
              {t("Contact page")}
            </Link>
            {lang === "ta"
              ? " வழியாகக் கேளுங்கள். பொது வெளியீட்டுக்கு முன், பொருந்தும் சட்ட மற்றும் தகவல் வைப்புத் தேவைகள் உட்பட, இந்தக் கொள்கையை நிறுவனம் பரிசீலிக்க வேண்டும்."
              : ". This policy should be reviewed by the business before public launch, including its applicable legal and retention requirements."}
          </p>
        </article>
      </div>
    </>
  );
}
