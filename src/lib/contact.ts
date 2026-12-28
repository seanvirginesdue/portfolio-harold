export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = { name: "", email: "", subject: "", message: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address, such as name@company.com.";
  }
  if (values.subject.trim().length < 3) errors.subject = "Enter a subject of at least 3 characters.";
  if (values.message.trim().length < 10) errors.message = "Enter a message of at least 10 characters.";
  return errors;
}

export function buildMailto(to: string, values: ContactValues): string {
  const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
}

/** Sends through Web3Forms and throws unless delivery was accepted. */
export async function sendMessage(accessKey: string, values: ContactValues, botcheck: boolean): Promise<void> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: accessKey, ...values, botcheck }),
    signal: AbortSignal.timeout(15_000),
  });
  const result = (await response.json()) as { success?: boolean };
  if (!response.ok || !result.success) throw new Error("Message was not accepted");
}
