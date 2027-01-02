// People sign in with a mobile number and password. Supabase signs in by email, so
// the number becomes an address on our own domain, which never receives mail.
export const MOBILE_DOMAIN = "mobile.quickservicesapk.in";

/** "90806 85844", "+91 90806-85844" or "09080685844" all give "919080685844". */
export function normaliseMobile(input: string): string | null {
  let digits = input.replace(/[\s()-]/g, "").replace(/^\+/, "");
  if (!/^\d+$/.test(digits)) return null;
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

/** What to sign in with. Accounts made before mobile sign-in still type their email. */
export function loginEmail(input: string): string | null {
  const value = input.trim();
  if (value.includes("@")) return value.toLowerCase();
  const digits = normaliseMobile(value);
  return digits ? `${digits}@${MOBILE_DOMAIN}` : null;
}

/** The email to show or keep on a booking: nothing for mobile-number accounts. */
export function realEmail(email: string | null | undefined): string {
  return email && !email.endsWith(`@${MOBILE_DOMAIN}`) ? email : "";
}
