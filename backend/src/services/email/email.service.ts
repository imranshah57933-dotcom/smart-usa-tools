import nodemailer from "nodemailer";
import { env } from "../../config/env";

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  if (!env.ENABLE_EMAIL) {
    console.info(
      `[Contact] Message received from ${payload.name} <${payload.email}> — subject: ${payload.subject}`
    );
    return;
  }

  if (!env.SMTP_HOST || !env.CONTACT_TO_EMAIL) {
    throw new Error("Email is enabled but SMTP or CONTACT_TO_EMAIL is not configured");
  }

  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: env.SMTP_USER
      ? { user: env.SMTP_USER, pass: env.SMTP_PASS }
      : undefined,
  });

  await transporter.sendMail({
    from: env.SMTP_FROM || env.SMTP_USER,
    to: env.CONTACT_TO_EMAIL,
    replyTo: payload.email,
    subject: `[Smart USA Tools] ${payload.subject}`,
    text: `From: ${payload.name} <${payload.email}>\n\n${payload.message}`,
  });
}
