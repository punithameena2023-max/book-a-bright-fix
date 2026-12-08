import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/marketplace";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions",
      "Terms for requesting local services and joining Quick Service as a provider.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <>
      <PageTitle title="Clear expectations. Better service." kicker="TERMS & CONDITIONS" />
      <div className="container-site">
        <article className="prose-content">
          <p>
            Last updated: 8 December 2026. These terms apply to use of the Quick Service
            marketplace.
          </p>
          <h2>Service requests</h2>
          <p>
            A booking submission is a request, not an automatically confirmed appointment. The team
            confirms availability, service scope, provider assignment, vehicle details and quote.
            Supply accurate contact and location details.
          </p>
          <h2>Accounts</h2>
          <p>
            Keep your password secure and use only your own account. Do not submit false requests,
            impersonate someone else or attempt to access another customer's private information.
          </p>
          <h2>Prices and payments</h2>
          <p>
            Quotes are confirmed separately for the requested work or journey. The platform does not
            currently take online payments. No deposit, cancellation charge or guaranteed response
            time is set by these terms.
          </p>
          <h2>Changes and cancellations</h2>
          <p>
            You can cancel a pending or accepted request in your account. Contact the team about
            changes to an assigned or ongoing service. Any agreed conditions must be communicated
            before the job.
          </p>
          <h2>Providers</h2>
          <p>
            Provider applications require administrator approval. Providers must supply accurate
            details and accept only work they can safely and competently carry out. Approval is not
            a guarantee of every service outcome.
          </p>
          <h2>Support and disputes</h2>
          <p>
            Keep booking-related discussions in your booking messages where possible. For issues,
            contact our team through the{" "}
            <Link to="/contact" className="text-primary underline">
              Contact page
            </Link>
            .
          </p>
          <h2>Before public launch</h2>
          <p>
            These terms describe the current application and must be reviewed by the business for
            applicable laws, business identity, responsibilities and dispute procedures before
            launch.
          </p>
        </article>
      </div>
    </>
  );
}
