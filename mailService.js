import { Resend } from "resend";

let resendClient;

function getResendClient() {
  if (resendClient) {
    return resendClient;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is missing in environment variables.");
  }

  resendClient = new Resend(apiKey);
  return resendClient;
}

export async function sendTestEmail({
  to = process.env.MAIL_TO,
  from = process.env.MAIL_FROM || "onboarding@resend.dev",
  subject = "Hello World",
  html = "<p>Congrats on sending your <strong>first email</strong>!</p>"
} = {}) {
  if (!to) {
    throw new Error("A recipient email is required. Set MAIL_TO or pass `to`.");
  }

  const resend = getResendClient();
  const response = await resend.emails.send({ from, to, subject, html });

  if (response?.error) {
    throw new Error(response.error.message || "Resend API returned an error.");
  }

  return response;
}
