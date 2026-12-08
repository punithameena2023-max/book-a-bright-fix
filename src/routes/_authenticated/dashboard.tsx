import { createFileRoute } from "@tanstack/react-router";
import { workspaceOptions } from "@/lib/queries";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () =>
    pageHead(
      "My Bookings & Profile",
      "Manage your Quick Service bookings, saved details, messages and notifications.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions()),
  component: () => <Workspace />,
});
