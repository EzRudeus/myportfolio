export const INQUIRY_WORD_LIMIT = 100;

export type InquiryPayload = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

export type InquiryError = {
  field?: keyof InquiryPayload;
  message: string;
};

export function countWords(value: string) {
  const trimmed = value.trim();

  if (!trimmed) {
    return 0;
  }

  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function trimToWordLimit(value: string, limit = INQUIRY_WORD_LIMIT) {
  const words = value.trim().split(/\s+/).filter(Boolean);
  return words.slice(0, limit).join(" ");
}

export function normalizeInquiryText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string) {
  return /^[+()\-\d\s]{7,}$/.test(value.trim());
}

export function validateInquiryPayload(raw: {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  message?: unknown;
}): { data?: InquiryPayload; error?: InquiryError } {
  const name = normalizeInquiryText(String(raw.name ?? ""));
  const phone = normalizeInquiryText(String(raw.phone ?? ""));
  const email = normalizeInquiryText(String(raw.email ?? ""));
  const message = normalizeInquiryText(String(raw.message ?? ""));

  if (!name) {
    return { error: { field: "name", message: "Name is required." } };
  }

  if (!phone) {
    return { error: { field: "phone", message: "Phone number is required." } };
  }

  if (!isValidPhone(phone)) {
    return { error: { field: "phone", message: "Enter a valid phone number." } };
  }

  if (!email) {
    return { error: { field: "email", message: "Email is required." } };
  }

  if (!isValidEmail(email)) {
    return { error: { field: "email", message: "Enter a valid email address." } };
  }

  const wordCount = countWords(message);

  if (!message) {
    return { error: { field: "message", message: "Message is required." } };
  }

  if (wordCount > INQUIRY_WORD_LIMIT) {
    return {
      error: {
        field: "message",
        message: `Message must be ${INQUIRY_WORD_LIMIT} words or fewer.`,
      },
    };
  }

  return {
    data: {
      name,
      phone,
      email,
      message,
    },
  };
}
