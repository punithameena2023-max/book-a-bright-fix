import { useQuery } from "@tanstack/react-query";

const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;

/**
 * True when the database service cannot be reached, so pages can offer phone
 * and WhatsApp instead of forms that would fail. False while still checking.
 */
export function useBackendDown() {
  const { data } = useQuery({
    queryKey: ["backend-health"],
    queryFn: async () => {
      try {
        const response = await fetch(`${url}/auth/v1/health`, {
          headers: { apikey: key ?? "" },
          signal: AbortSignal.timeout(8000),
        });
        return response.status >= 500;
      } catch {
        return true;
      }
    },
    enabled: !!url,
    staleTime: 60000,
    retry: false,
  });
  // No address at all means no database has been connected yet.
  return !url || data === true;
}
