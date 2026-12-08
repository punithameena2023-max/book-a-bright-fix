import { createFileRoute } from "@tanstack/react-router";
import { workspaceOptions } from "@/lib/queries";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/_authenticated/jobs")({
  head: () =>
    pageHead(
      "Provider Workspace",
      "Manage your approved Quick Service provider availability and assigned jobs.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions()),
  component: () => <Workspace mode="provider" />,
});
