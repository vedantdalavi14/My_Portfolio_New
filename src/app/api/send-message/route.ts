import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const emailUser = process.env.EMAIL_USERNAME;
    const emailPass = process.env.EMAIL_PASSWORD;
    const recipientEmail = process.env.RECIPIENT_EMAIL || emailUser;

    if (!emailUser || !emailPass || !recipientEmail) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Set EMAIL_USERNAME, EMAIL_PASSWORD, and RECIPIENT_EMAIL in .env.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    await transporter.sendMail({
      from: emailUser,
      to: recipientEmail,
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f4efe6; border: 2px solid #141a24;">
          <div style="background: #141a24; color: #ffffff; padding: 16px 20px;">
            <h2 style="margin: 0; font-size: 20px;">New Portfolio Message</h2>
          </div>
          <div style="background: #ffffff; padding: 20px; border: 2px solid #141a24; border-top: none;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <p><strong>Message:</strong><br/>${safeMessage}</p>
          </div>
        </div>
      `,
    });

    await transporter.sendMail({
      from: emailUser,
      to: email,
      subject: "Thank you for reaching out!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f4efe6; border: 2px solid #141a24;">
          <div style="background: #608f1b; color: #ffffff; padding: 16px 20px; border: 2px solid #141a24;">
            <h2 style="margin: 0; font-size: 20px;">Message Received!</h2>
          </div>
          <div style="background: #ffffff; padding: 20px; border: 2px solid #141a24; border-top: none;">
            <p>Hi ${safeName},</p>
            <p>Thanks for getting in touch through my portfolio! I received your message and will reply soon.</p>
            <p>Best,<br/><strong>Vedant Dalavi</strong></p>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Send message error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
