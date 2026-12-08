import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/marketplace";
import { pageHead } from "@/lib/catalog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Frequently Asked Questions",
      "Answers about Quick Service bookings, provider approval, service locations and customer accounts.",
    ),
  component: FAQ,
});
function FAQ() {
  const items = [
    [
      "Where is Quick Service available?",
      "Our initial service area is Aruppukkottai, Tamil Nadu, India. New locations will be announced as we expand.",
    ],
    [
      "Is my booking confirmed immediately?",
      "No. Submitting a request gives you a booking reference. Our team reviews availability and the scope, then updates your booking status.",
    ],
    [
      "How much will my service cost?",
      "Prices depend on the work or journey. The team confirms the scope and quote before the service. This platform does not collect payments online at this stage.",
    ],
    [
      "How are service providers approved?",
      "Providers submit their business and contact details. Only administrators can approve an application and make the provider active.",
    ],
    [
      "Can I save my details?",
      "Yes. Sign in and save your name, mobile number and address in your profile. You can use these for a new booking and review them before submitting.",
    ],
    [
      "Can I cancel a request?",
      "You can cancel pending or accepted requests from your account. For an assigned or ongoing job, message our team. No cancellation fees are specified on the platform.",
    ],
    [
      "How do I get booking updates?",
      "Your account displays your current booking status and in-app notifications. Booking emails and SMS are not enabled until the relevant integrations are configured.",
    ],
    [
      "How do I contact the team?",
      "Send a message from your booking, or use the Contact page for general enquiries.",
    ],
  ];
  return (
    <>
      <PageTitle title="A few things you might be wondering." kicker="FREQUENTLY ASKED QUESTIONS" />
      <div className="container-site max-w-3xl py-12">
        <Accordion type="single" collapsible>
          {items.map(([q, a], i) => (
            <AccordionItem value={String(i)} key={q}>
              <AccordionTrigger className="text-left py-6 font-semibold">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-7">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-sm text-muted-foreground">
          Still have a question?{" "}
          <Link to="/contact" className="text-primary underline">
            Talk to our team.
          </Link>
        </p>
      </div>
    </>
  );
}
