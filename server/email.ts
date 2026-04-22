import nodemailer from "nodemailer";
import { ENV } from "./_core/env";

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
}

export async function sendContactEmail(data: ContactFormData): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: ENV.gmailFromAddress,
      pass: ENV.gmailAppPassword,
    },
  });

  const serviceLabel = data.service && data.service !== "Select a service" ? data.service : "Not specified";
  const phoneLabel = data.phone || "Not provided";
  const messageLabel = data.message || "No message provided";

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 20px; border-radius: 8px;">
      <div style="background: #1a2e1a; padding: 24px; border-radius: 8px 8px 0 0; text-align: center;">
        <h1 style="color: #4ade44; margin: 0; font-size: 24px; letter-spacing: 2px;">TA MOWING & LAWNCARE</h1>
        <p style="color: #ffffff; margin: 8px 0 0; font-size: 14px;">New Contact Form Submission</p>
      </div>
      <div style="background: #ffffff; padding: 24px; border-radius: 0 0 8px 8px; border: 1px solid #e0e0e0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666; font-size: 13px; width: 140px;">
              <strong>Name</strong>
            </td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #222; font-size: 14px;">
              ${data.firstName} ${data.lastName}
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666; font-size: 13px;">
              <strong>Email</strong>
            </td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #222; font-size: 14px;">
              <a href="mailto:${data.email}" style="color: #4ade44;">${data.email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666; font-size: 13px;">
              <strong>Phone</strong>
            </td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #222; font-size: 14px;">
              ${phoneLabel}
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666; font-size: 13px;">
              <strong>Service</strong>
            </td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #222; font-size: 14px;">
              ${serviceLabel}
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #666; font-size: 13px; vertical-align: top;">
              <strong>Message</strong>
            </td>
            <td style="padding: 10px 0; color: #222; font-size: 14px; line-height: 1.6;">
              ${messageLabel}
            </td>
          </tr>
        </table>
        <div style="margin-top: 24px; padding: 16px; background: #f0fdf0; border-left: 4px solid #4ade44; border-radius: 4px;">
          <p style="margin: 0; color: #555; font-size: 13px;">
            💡 <strong>Tip:</strong> Hit Reply to respond directly to ${data.firstName} — the reply-to is set to their email address.
          </p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"TA Mowing & Lawncare" <${ENV.gmailFromAddress}>`,
    to: ENV.gmailFromAddress,
    replyTo: data.email,
    subject: `New Quote Request — ${data.firstName} ${data.lastName}`,
    html: htmlBody,
    text: `New contact form submission from ${data.firstName} ${data.lastName}\n\nEmail: ${data.email}\nPhone: ${phoneLabel}\nService: ${serviceLabel}\n\nMessage:\n${messageLabel}`,
  });
}
