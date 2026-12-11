import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { OWNER_PROFILE } from "@/data/portfolio";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      fullName?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!subject || subject.length < 3) {
      return NextResponse.json(
        { ok: false, error: "Please enter a subject (at least 3 characters)." },
        { status: 400 }
      );
    }
    if (!message || message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please enter a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || OWNER_PROFILE.email;
    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "Portfolio OS <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio OS] ${subject}`,
          text: `Sender: ${fullName} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text();
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: `Email delivery provider error (${res.status}): ${errBody.slice(0, 160)}`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        message: "Transmission delivered successfully.",
      });
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || "587");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Portfolio OS Uplink" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio OS] ${subject}`,
        text: `Sender: ${fullName} <${email}>\nSubject: ${subject}\n\n${message}`,
      });

      return NextResponse.json({
        ok: true,
        provider: "smtp",
        message: "Transmission delivered successfully via SMTP.",
      });
    }

    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Server email credentials (RESEND_API_KEY or SMTP_HOST/SMTP_USER/SMTP_PASS) are not configured. No message was sent. Use the direct email link below to send via your mail client.",
      },
      { status: 503 }
    );
  } catch (err) {
    const details = err instanceof Error ? err.message : "Unknown delivery error";
    return NextResponse.json(
      { ok: false, error: `Failed to process transmission: ${details}` },
      { status: 500 }
    );
  }
}
