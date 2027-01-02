import { categoryFor } from "../../src/lib/catalog";
import { indiaToday } from "../../src/lib/validation";
import type { Booking, Provider, Status } from "./data";

export const STATUS_LABEL: Record<Status, string> = {
  pending: "New",
  under_review: "Needs provider",
  accepted: "Accepted",
  assigned: "Assigned",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
  rejected: "Rejected",
};

export const isClosed = (status: Status) =>
  status === "completed" || status === "cancelled" || status === "rejected";

export const isNew = (status: Status) => status === "pending" || status === "under_review";

export const serviceName = (slug: string) => categoryFor(slug)?.name ?? slug;

export const rupees = (value: number) =>
  `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export function day(date: string) {
  const today = indiaToday();
  if (date === today) return "Today";
  const value = new Date(`${date}T00:00:00`);
  const diff = Math.round((value.getTime() - new Date(`${today}T00:00:00`).getTime()) / 864e5);
  if (diff === 1) return "Tomorrow";
  return value.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

export function clock(time: string) {
  const [h = 0, m = 0] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

/** Digits with the country code, for tel: and WhatsApp links. */
export function dialable(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

export const telHref = (phone: string) => `tel:+${dialable(phone)}`;

export const whatsappHref = (phone: string, text = "") =>
  `https://wa.me/${dialable(phone)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** The job as sent to a provider. The quote and commission are never included. */
export function jobMessage(b: Booking, provider: Provider) {
  const category = categoryFor(b.category_slug);
  const extras = (category?.extras ?? [])
    .filter((f) => b.details[f.name])
    .map((f) => `${f.label}: ${b.details[f.name]}`);
  return [
    `Hello ${provider.business_name}, a job from Quick Service (${b.reference})`,
    `Service: ${serviceName(b.category_slug)}${b.service_option ? ` - ${b.service_option}` : ""}`,
    ...extras,
    `Date: ${b.service_date}, ${clock(b.pickup_time)}`,
    `Place: ${b.pickup}`,
    ...(b.drop_location ? [`To: ${b.drop_location}`] : []),
    `Customer: ${b.customer_name}, ${b.phone}`,
    ...(b.requirements ? [`Note: ${b.requirements}`] : []),
  ].join("\n");
}
