import { z } from "zod";
export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9]{10,15}$/, "Enter a valid mobile number (10–15 digits).");
export const emailSchema = z.string().trim().email("Enter a valid email address.").max(255);
export const profileSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: phoneSchema,
  address: z.string().trim().max(500),
  city: z.literal("Aruppukkottai"),
});
export const bookingSchema = z
  .object({
    category_slug: z.enum([
      "taxi",
      "cleaning",
      "electrician",
      "plumbing",
      "ac",
      "appliance",
      "painting",
      "carpenter",
      "local",
    ]),
    customer_name: z.string().trim().min(2, "Enter your full name.").max(100),
    phone: phoneSchema,
    email: emailSchema,
    pickup: z.string().trim().min(3, "Enter the service or pickup address.").max(500),
    drop_location: z.string().trim().max(500).default(""),
    vehicle: z
      .enum(["", "4-Seater Car", "5-Seater Car", "7-Seater Car", "Premium Car"])
      .default(""),
    service_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine((value) => value >= indiaToday(), "Choose today or a future date."),
    pickup_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Select a valid time."),
    requirements: z.string().trim().max(2000).default(""),
    request_key: z.uuid(),
  })
  .superRefine((data, ctx) => {
    if (data.category_slug === "taxi") {
      if (data.drop_location.length < 3)
        ctx.addIssue({
          code: "custom",
          path: ["drop_location"],
          message: "Enter the drop location.",
        });
      if (!data.vehicle)
        ctx.addIssue({ code: "custom", path: ["vehicle"], message: "Select a vehicle." });
    }
  });
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  message: z.string().trim().min(1).max(2000),
});
export const providerSchema = z.object({
  business_name: z.string().trim().min(2).max(100),
  phone: phoneSchema,
  category_slug: bookingSchema.shape.category_slug,
  city: z.literal("Aruppukkottai"),
  bio: z.string().trim().max(1000),
});
export function indiaToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
export function errorMessage(error: unknown) {
  return error instanceof z.ZodError
    ? (error.issues[0]?.message ?? "Please check your details.")
    : error instanceof Error
      ? error.message
      : "Something went wrong. Please try again.";
}
export type BookingInput = z.input<typeof bookingSchema>;
