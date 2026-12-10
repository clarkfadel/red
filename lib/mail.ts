import "server-only";
import nodemailer from "nodemailer";

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

/** Sends a plain-text email. Returns false (and logs) when SMTP is not set up or sending fails. */
export async function sendMail(options: { to: string; subject: string; text: string; replyTo?: string }) {
  if (!mailConfigured()) {
    console.info("[mail] SMTP is not configured; skipped:", options.subject);
    return false;
  }
  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: options.to,
      subject: options.subject,
      text: options.text,
      replyTo: options.replyTo,
    });
    return true;
  } catch (error) {
    console.error("[mail] sending failed:", error);
    return false;
  }
}
