import { loginEmail } from "@/lib/mobile-login";
import { describe, it, expect } from "vitest";
import { allOptions, categoryFor } from "@/lib/catalog";
import { bookingSchema, indiaToday, phoneSchema } from "@/lib/validation";

const option = (slug: string) => allOptions(categoryFor(slug)!)[0]!;

const request = {
  category_slug: "auto",
  service_option: option("auto"),
  customer_name: "Test Customer",
  phone: "9876543210",
  email: "customer@example.com",
  pickup: "Aruppukottai bus stand",
  drop_location: "Madurai airport",
  service_date: indiaToday(),
  pickup_time: "10:30",
  requirements: "",
  request_key: "8d0a3df4-936d-4d32-8575-7770bf9c9bde",
};

const accepts = (changes: Record<string, unknown> = {}) =>
  bookingSchema.safeParse({ ...request, ...changes }).success;

describe("Booking rules", () => {
  it("accepts a complete request", () => {
    expect(accepts()).toBe(true);
  });
  it("requires a service option from the chosen category", () => {
    expect(accepts({ service_option: "" })).toBe(false);
    expect(accepts({ service_option: option("water") })).toBe(false);
  });
  it("requires a destination for a ride", () => {
    expect(accepts({ drop_location: "" })).toBe(false);
  });
  it("does not ask home services for a destination", () => {
    expect(
      accepts({ category_slug: "local", service_option: option("local"), drop_location: "" }),
    ).toBe(true);
  });
  it("rejects past dates", () => {
    expect(accepts({ service_date: "2020-01-01" })).toBe(false);
  });
  it("requires a request key for duplicate protection", () => {
    expect(accepts({ request_key: "" })).toBe(false);
  });
  it("requires contact and pickup information", () => {
    for (const field of ["customer_name", "phone", "pickup"])
      expect(accepts({ [field]: "" })).toBe(false);
  });
  it("takes a blank email, as mobile-number accounts have none, but not a broken one", () => {
    expect(accepts({ email: "" })).toBe(true);
    expect(accepts({ email: "not-an-email" })).toBe(false);
  });
  it("reads a mobile number however it is typed", () => {
    for (const typed of ["90806 85844", "+91 90806-85844", "09080685844", "919080685844"])
      expect(loginEmail(typed)).toBe("919080685844@mobile.quickservicesapk.in");
    expect(loginEmail("Owner@Example.org")).toBe("owner@example.org");
    expect(loginEmail("12345")).toBeNull();
  });
  it("rejects malformed mobile numbers", () => {
    expect(phoneSchema.safeParse("98765").success).toBe(false);
    expect(phoneSchema.safeParse("+919876543210").success).toBe(true);
  });
});
