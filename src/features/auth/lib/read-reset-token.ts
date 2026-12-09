/**
 * The reset email holds a link like https://.../reset-password?token=abc.
 * The user may paste the whole link or just the token; both give "abc".
 */
export function readResetToken(text: string) {
  const trimmed = text.trim();
  const match = trimmed.match(/[?&]token=([^&#\s]+)/);
  return match ? decodeURIComponent(match[1]) : trimmed;
}
