import { createMiddleware } from "@tanstack/react-start";
import { backendConfigured, supabase } from "./client";

// Must be registered as a global `functionMiddleware` in `src/start.ts`; otherwise
// the browser never attaches the bearer token to serverFn RPCs.
export const attachSupabaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const token = backendConfigured
      ? (await supabase.auth.getSession()).data.session?.access_token
      : undefined;
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },
);
