import { queryOptions } from "@tanstack/react-query";
import { getPublicCatalog, getWorkspace, getMessages } from "./marketplace.functions";
export const catalogOptions = queryOptions({
  queryKey: ["catalog"],
  queryFn: () => getPublicCatalog(),
  staleTime: 60000,
});
export const workspaceOptions = (page = 0) =>
  queryOptions({
    queryKey: ["workspace", page],
    queryFn: () => getWorkspace({ data: { page } }),
    staleTime: 15000,
  });
export const messageOptions = (bookingId: string) =>
  queryOptions({
    queryKey: ["messages", bookingId],
    queryFn: () => getMessages({ data: { bookingId } }),
    refetchInterval: 15000,
  });
