/**
 * Shared client-side sanitization and input validation helpers.
 */

const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Escapes HTML special characters to prevent HTML injection / XSS
 * when generating downloadable HTML/Word documents.
 */
export function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}

/**
 * Escapes HTML special characters and converts newlines into <br> tags.
 */
export function formatHtmlText(value: unknown): string {
  return escapeHtml(value).replace(/\r?\n/g, '<br>');
}

/**
 * Clamps a numeric value safely into [min, max], returning fallback if NaN.
 */
export function clampNumber(
  value: number,
  min: number,
  max: number,
  fallback: number
): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

/**
 * Validates a standard email format (max 254 chars per RFC 5321).
 */
export function isValidEmail(email: string): boolean {
  const trimmed = email.trim().toLowerCase();
  if (trimmed.length < 3 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}
