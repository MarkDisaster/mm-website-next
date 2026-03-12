"use server";

type ContactFormState = {
  success: boolean;
  message: string;
  errors: Record<string, string>;
};

const CF7_URL = process.env.WORDPRESS_CF7_URL;

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  if (!CF7_URL) {
    return {
      success: false,
      message: "Kontaktní formulář není nakonfigurován.",
      errors: {},
    };
  }

  const res = await fetch(CF7_URL, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  if (data.status === "mail_sent") {
    return {
      success: true,
      message: data.message,
      errors: {},
    };
  }

  const errors: Record<string, string> = {};

  if (data.invalid_fields) {
    for (const field of data.invalid_fields) {
      const key = field.error_id?.replace(/-/g, "") ?? field.field;
      errors[key] = field.message;
    }
  }

  return {
    success: false,
    message: data.message ?? "Odeslání se nezdařilo.",
    errors,
  };
}
