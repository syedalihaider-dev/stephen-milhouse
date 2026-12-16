/**
 * Contact form rules, shared by the browser (instant feedback) and the
 * server (the authority). Pure: no secrets, no I/O.
 */

export const inquiryTypes = [
  { value: "general", label: "General Inquiry" },
  { value: "reader", label: "Reader Feedback" },
  { value: "media", label: "Media & Interview Requests" },
  { value: "speaking", label: "Speaking Engagements" },
  { value: "business", label: "Publishing & Business Inquiries" },
  { value: "other", label: "Other" },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]["value"];

export const limits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
  organization: { max: 200 },
} as const;

export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
  organization: string;
};

export type ContactData = Omit<ContactInput, "inquiryType"> & { inquiryType: InquiryType };

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

// Control characters except tab and newline (allowed only in the message).
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const LINE_BREAKS = /[\r\n\u2028\u2029]+/g;

/** One-line fields: strip control characters and line breaks (blocks header injection), collapse spaces. */
export const cleanLine = (v: unknown) =>
  (typeof v === "string" ? v : "").normalize("NFC").replace(CONTROL, "").replace(LINE_BREAKS, " ").replace(/\s+/g, " ").trim();

/** The message: keep line breaks (normalised to \n), strip other control characters. */
export const cleanText = (v: unknown) =>
  (typeof v === "string" ? v : "")
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u2028\u2029]/g, "\n")
    .replace(CONTROL, "")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();

/** Practical address check: one @, a dotted domain, no spaces, quotes or angle brackets. */
const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
export const isEmail = (v: string) => v.length <= limits.email.max && EMAIL.test(v) && !v.includes("..");

const isInquiry = (v: string): v is InquiryType => inquiryTypes.some((t) => t.value === v);

export const inquiryLabel = (v: InquiryType) => inquiryTypes.find((t) => t.value === v)!.label;

/** Clean and check every field. Returns the clean data, or the errors to show. */
export function validateContact(raw: Partial<Record<keyof ContactInput, unknown>>):
  | { ok: true; data: ContactData }
  | { ok: false; errors: FieldErrors } {
  const v: ContactInput = {
    name: cleanLine(raw.name),
    email: cleanLine(raw.email).replace(/\s/g, ""),
    subject: cleanLine(raw.subject),
    inquiryType: cleanLine(raw.inquiryType),
    message: cleanText(raw.message),
    organization: cleanLine(raw.organization),
  };
  const e: FieldErrors = {};

  if (!v.name) e.name = "Please enter your full name.";
  else if (v.name.length < limits.name.min) e.name = "Please enter your full name.";
  else if (v.name.length > limits.name.max) e.name = `Please keep your name under ${limits.name.max} characters.`;

  if (!v.email) e.email = "Please enter your email address, so Stephen can reply.";
  else if (!isEmail(v.email)) e.email = "That email address doesn’t look right. Please check it (for example, name@example.com).";

  if (!v.subject) e.subject = "Please add a subject.";
  else if (v.subject.length < limits.subject.min) e.subject = "Please make the subject a little longer.";
  else if (v.subject.length > limits.subject.max) e.subject = `Please keep the subject under ${limits.subject.max} characters.`;

  if (!v.inquiryType) e.inquiryType = "Please choose what your message is about.";
  else if (!isInquiry(v.inquiryType)) e.inquiryType = "Please choose one of the options listed.";

  if (!v.message) e.message = "Please write your message.";
  else if (v.message.length < limits.message.min) e.message = `Your message is very short. Please write at least ${limits.message.min} characters.`;
  else if (v.message.length > limits.message.max) e.message = `Please keep your message under ${limits.message.max.toLocaleString("en-US")} characters.`;

  if (v.organization.length > limits.organization.max) e.organization = `Please keep this under ${limits.organization.max} characters.`;

  if (Object.keys(e).length) return { ok: false, errors: e };
  return { ok: true, data: { ...v, inquiryType: v.inquiryType as InquiryType } };
}

/** What the API returns. The browser shows success only for `{ ok: true }`. */
export type ContactResponse =
  | { ok: true; id: string }
  | {
      ok: false;
      code: "validation" | "spam" | "too-fast" | "rate-limited" | "not-configured" | "provider" | "bad-request" | "forbidden";
      message: string;
      errors?: FieldErrors;
      retryAfter?: number;
    };
