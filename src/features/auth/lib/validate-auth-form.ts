// The same rules (and Bangla messages) as the web app's features/auth/schemas.ts.
// The server checks again, so these only save a round trip.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

/** Returns an error message, or null when the value is fine. */
export function validateEmail(email: string) {
  if (!EMAIL_PATTERN.test(email.trim())) return "ঠিকঠাক একটা ইমেইল দাও তো।";
  return null;
}

export function validateNewPassword(password: string) {
  if (password.length < MIN_PASSWORD_LENGTH) return "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।";
  return null;
}

export function validateName(name: string) {
  if (name.trim().length === 0) return "নামটা তো দাও!";
  return null;
}

export function validateLoginPassword(password: string) {
  if (password.length === 0) return "পাসওয়ার্ড ছাড়া ঢোকা যাবে না 🔐";
  return null;
}
