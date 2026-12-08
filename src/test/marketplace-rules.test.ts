import { describe, it, expect } from "vitest";
import { bookingSchema, indiaToday, phoneSchema } from "@/lib/validation";
const request = {
  category_slug: "taxi",
  customer_name: "Test Customer",
  phone: "9876543210",
  email: "customer@example.com",
  pickup: "Aruppukkottai bus stand",
  drop_location: "Madurai airport",
  vehicle: "4-Seater Car",
  service_date: indiaToday(),
  pickup_time: "10:30",
  requirements: "",
  request_key: "8d0a3df4-936d-4d32-8575-7770bf9c9bde",
};
describe("Booking rules", () => {
  it("requires a vehicle for taxi booking", () => {
    expect(bookingSchema.safeParse({ ...request, vehicle: "" }).success).toBe(false);
  });
  it("requires a drop location for taxi booking", () => {
    expect(bookingSchema.safeParse({ ...request, drop_location: "" }).success).toBe(false);
  });
  it("accepts the requested 4, 5, 7 seater and premium vehicle options", () => {
    for (const vehicle of ["4-Seater Car", "5-Seater Car", "7-Seater Car", "Premium Car"])
      expect(bookingSchema.safeParse({ ...request, vehicle }).success).toBe(true);
    expect(bookingSchema.safeParse({ ...request, vehicle: "Bus" }).success).toBe(false);
  });
  it("rejects past travel dates", () => {
    expect(bookingSchema.safeParse({ ...request, service_date: "2020-01-01" }).success).toBe(false);
  });
  it("requires a request key for duplicate protection", () => {
    expect(bookingSchema.safeParse({ ...request, request_key: "" }).success).toBe(false);
  });
  it("requires contact and pickup information", () => {
    for (const field of ["customer_name", "email", "phone", "pickup"])
      expect(bookingSchema.safeParse({ ...request, [field]: "" }).success).toBe(false);
  });
  it("allows home services without a vehicle or drop location", () => {
    expect(
      bookingSchema.safeParse({
        ...request,
        category_slug: "cleaning",
        vehicle: "",
        drop_location: "",
      }).success,
    ).toBe(true);
  });
  it("rejects malformed mobile numbers", () => {
    expect(phoneSchema.safeParse("98765").success).toBe(false);
    expect(phoneSchema.safeParse("+919876543210").success).toBe(true);
  });
});
