import { z } from "zod";
import { allOptions, categoryFor } from "./catalog";

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9]{10,15}$/, "Enter a valid mobile number (10–15 digits).");

export const emailSchema = z.string().trim().email("Enter a valid email address.").max(255);

export const signupSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name.").max(100),
  mobile: z.string().trim().max(20),
  password: z.string().min(8, "Use at least 8 characters.").max(128),
});

export const profileSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: phoneSchema,
  address: z.string().trim().max(500),
  city: z.literal("Aruppukottai"),
});

export const categorySlugs = [
  "water",
  "travel",
  "auto",
  "goods",
  "heavy",
  "tractor",
  "borewell",
  "septic",
  "marriage",
  "photography",
  "real-estate",
  "acting-drivers",
  "local",
] as const;

export const bookingSchema = z
  .object({
    category_slug: z.enum(categorySlugs),
    service_option: z.string().trim().max(300),
    customer_name: z.string().trim().min(2, "Enter your full name.").max(100),
    phone: phoneSchema,
    // Optional: people who sign in by mobile number may not have one.
    email: z.union([z.literal(""), emailSchema]).default(""),
    pickup: z.string().trim().min(3, "Enter the service location.").max(500),
    drop_location: z.string().trim().max(500).default(""),
    service_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
      .refine((value) => value >= indiaToday(), "Choose today or a future date."),
    pickup_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Select a valid time."),
    details: z.record(z.string(), z.string().trim().max(500)).default({}),
    requirements: z.string().trim().max(2000).default(""),
    request_key: z.uuid(),
  })
  .superRefine((data, ctx) => {
    const c = categoryFor(data.category_slug);
    if (!c) return;

    const valid = allOptions(c);
    const chosen = data.service_option.split(", ").filter(Boolean);

    if (
      !chosen.length ||
      (!c.multi && chosen.length > 1) ||
      chosen.some((o) => !valid.includes(o))
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["service_option"],
        message: `Select ${c.optionLabel.toLowerCase()}.`,
      });
    }

    if (c.dropLabel && data.drop_location.length < 3) {
      ctx.addIssue({
        code: "custom",
        path: ["drop_location"],
        message: `Enter the ${c.dropLabel.toLowerCase()}.`,
      });
    }

    for (const f of c.extras) {
      const v = data.details[f.name] ?? "";

      if (f.required && !v) {
        ctx.addIssue({
          code: "custom",
          path: ["details", f.name],
          message: `Enter ${f.label.toLowerCase()}.`,
        });
      }

      if (f.type === "number" && v && !/^[1-9]\d{0,4}$/.test(v)) {
        ctx.addIssue({
          code: "custom",
          path: ["details", f.name],
          message: `Enter a valid ${f.label.toLowerCase()}.`,
        });
      }

      if (f.type === "select" && v && !f.options?.includes(v)) {
        ctx.addIssue({
          code: "custom",
          path: ["details", f.name],
          message: `Choose ${f.label.toLowerCase()}.`,
        });
      }
    }

    for (const key of Object.keys(data.details)) {
      if (!c.extras.some((f) => f.name === key)) {
        ctx.addIssue({
          code: "custom",
          path: ["details", key],
          message: "Unexpected detail.",
        });
      }
    }
  });

export function commissionFor(amount: number, rate: number) {
  const commission = Math.round(amount * rate) / 100;

  return {
    commission,
    providerAmount: Math.round((amount - commission) * 100) / 100,
  };
}

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  message: z.string().trim().min(1).max(2000),
});

export const providerSchema = z.object({
  business_name: z.string().trim().min(2).max(100),
  phone: phoneSchema,
  category_slug: z.enum(categorySlugs),
  city: z.literal("Aruppukottai"),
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
