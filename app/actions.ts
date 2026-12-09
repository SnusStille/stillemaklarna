"use server";

export type InquiryState = {
  status: "idle" | "error" | "sent";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Placeholder "delivery" for project inquiries. There's no mailer/CRM
   wired up yet, so this structured, timestamped log line is the studio's
   only record that an inquiry happened — an interim step, not leftover
   debug output, and easy to swap for a real provider call later without
   touching the caller. */
function recordInquiry(email: string) {
  console.info("[forma-studio] inquiry received", {
    email,
    receivedAt: new Date().toISOString(),
  });
}

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  // TODO: replace with a real mailer/CRM call (e.g. Resend, Postmark) once
  // the studio has one. `recordInquiry` is the interim source of truth.
  recordInquiry(email);

  return { status: "sent", message: "Thank you — we’ll be in touch." };
}
