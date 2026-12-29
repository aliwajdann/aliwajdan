export const contactLimits = { name: 120, email: 254, subject: 150, message: 5000 } as const;

type ContactField = keyof typeof contactLimits;
export type ContactFields = Record<ContactField, string>;

type ContactValidation =
  | { fields: ContactFields }
  | { field: ContactField; message: string };

const fieldNames = ["name", "email", "subject", "message"] as const;
const fieldLabels = { name: "your name", email: "your email address", subject: "the project type", message: "the project details" };

function isEmailAddress(value: string) {
  const [local, domain, extra] = value.split("@");
  return extra === undefined && Boolean(domain)
    && local.length <= 64
    && /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i.test(local)
    && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,58}[a-z0-9])$/i.test(domain);
}

export function validateContactFields(input: Record<string, unknown>): ContactValidation {
  const fields: ContactFields = { name: "", email: "", subject: "", message: "" };

  for (const field of fieldNames) {
    const raw = input[field];
    if (typeof raw !== "string" || !raw.trim()) {
      return { field, message: `Enter ${fieldLabels[field]}.` };
    }
    if (raw.length > contactLimits[field]) {
      return { field, message: `Keep ${fieldLabels[field]} to ${contactLimits[field]} characters or fewer.` };
    }

    const value = raw.trim();
    if (field === "email" && !isEmailAddress(value)) {
      return { field, message: "Enter a valid email address, such as you@company.com." };
    }
    if (field !== "message" && (/\p{Cc}|[\u2028\u2029]/u).test(value)) {
      return { field, message: `Enter ${fieldLabels[field]} on one line.` };
    }

    fields[field] = value;
  }

  return { fields };
}
