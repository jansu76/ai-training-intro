/**
 * Validates an email address with a pragmatic, dependency-free check.
 *
 * Requires exactly one "@", a non-empty local part, and a domain made of
 * dot-separated labels ending in an alphabetic TLD of at least two letters.
 * Whitespace anywhere makes the address invalid.
 */
const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

export function validateEmail(email: string): boolean {
  if (typeof email !== "string" || email.length > 254) {
    return false;
  }
  return EMAIL_PATTERN.test(email);
}
