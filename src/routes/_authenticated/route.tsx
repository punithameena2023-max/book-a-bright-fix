import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { backendConfigured, supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    if (!backendConfigured) throw redirect({ to: "/auth", search: { mode: "login" } });
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth", search: { mode: "login" } });
  },
  component: () => <Outlet />,
});
