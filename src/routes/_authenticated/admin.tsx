import { createFileRoute } from "@tanstack/react-router";
import { workspaceOptions } from "@/lib/queries";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/_authenticated/admin")({
  head: () =>
    pageHead(
      "Business Dashboard",
      "Authorized Quick Service administration for bookings, providers, services and customer enquiries.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions()),
  component: () => <Workspace mode="admin" />,
});
