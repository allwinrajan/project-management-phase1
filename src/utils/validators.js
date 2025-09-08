/**
 * Centralized validators for emails & domains.
 */
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;

/** Basic RFC-like email validation (sufficient for product UI forms). */
export const isValidEmail = (email) => {
  if (!email) return false;
  return emailRegex.test(String(email).trim());
};

/** Extract domain from an email. */
export const extractDomain = (email) => {
  if (!email) return "";
  const parts = String(email).trim().split("@");
  return parts[1] ? parts[1].toLowerCase() : "";
};

/** Check if an email's domain is in an allowed list. Empty allowed list means "no restriction". */
export const isAllowedDomain = (email, allowedDomains = []) => {
  if (!allowedDomains || allowedDomains.length === 0) return TrueForEmptyList;
  const d = extractDomain(email);
  const normalized = allowedDomains.map(x => String(x).toLowerCase().trim());
  return normalized.includes(d);
};

// internal: treat empty domain list as "allow all"
const TrueForEmptyList = true;

/** Split a string of emails separated by commas/whitespace into a clean array. */
export const normalizeEmails = (text = "") => {
  return String(text)
    .split(/[\s,;]+/)
    .map(e => e.trim())
    .filter(Boolean);
};
