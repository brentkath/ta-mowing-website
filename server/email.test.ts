import { describe, it, expect, vi } from "vitest";

// Mock nodemailer to avoid real email sending during tests
vi.mock("nodemailer", () => ({
  default: {
    createTransport: vi.fn(() => ({
      sendMail: vi.fn().mockResolvedValue({ messageId: "test-message-id" }),
    })),
  },
}));

// Mock ENV to simulate credentials being present
vi.mock("./_core/env", () => ({
  ENV: {
    gmailAppPassword: "test-app-password",
    gmailFromAddress: "tamowing28@gmail.com",
  },
}));

import nodemailer from "nodemailer";
import { sendContactEmail } from "./email";

describe("sendContactEmail", () => {
  it("creates a transporter with Gmail SMTP settings", async () => {
    await sendContactEmail({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "515-555-1234",
      service: "Lawn Maintenance",
      message: "I need weekly mowing.",
    });

    expect(nodemailer.createTransport).toHaveBeenCalledWith({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "tamowing28@gmail.com",
        pass: "test-app-password",
      },
    });
  });

  it("sends an email with the correct recipient and subject", async () => {
    const mockSendMail = vi.fn().mockResolvedValue({ messageId: "test-id" });
    vi.mocked(nodemailer.createTransport).mockReturnValue({
      sendMail: mockSendMail,
    } as any);

    await sendContactEmail({
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      service: "Landscaping",
      message: "Need landscaping help.",
    });

    expect(mockSendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "tamowing28@gmail.com",
        replyTo: "jane@example.com",
        subject: "New Quote Request — Jane Smith",
      })
    );
  });

  it("handles missing optional fields gracefully", async () => {
    const mockSendMail = vi.fn().mockResolvedValue({ messageId: "test-id" });
    vi.mocked(nodemailer.createTransport).mockReturnValue({
      sendMail: mockSendMail,
    } as any);

    // Should not throw even with minimal data
    await expect(
      sendContactEmail({
        firstName: "Bob",
        lastName: "Jones",
        email: "bob@example.com",
      })
    ).resolves.not.toThrow();
  });
});
