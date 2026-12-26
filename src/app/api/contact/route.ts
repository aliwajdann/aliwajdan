export const runtime = "nodejs";

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const data: unknown = await request.json().catch(() => null);
  if (!data || typeof data !== "object") {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const { name, email, subject, message } = data as Record<string, unknown>;
  if (
    typeof name !== "string" || !name.trim() || name.length > 120
    || typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || typeof subject !== "string" || !subject.trim() || subject.length > 150 || /[\r\n]/.test(subject)
    || typeof message !== "string" || !message.trim() || message.length > 5000
  ) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;
  if (!user || !pass) {
    return NextResponse.json({ success: false }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transporter.sendMail({
      from: { name: "Portfolio Contact", address: user },
      to: user,
      replyTo: email,
      subject: subject.trim(),
      text: `Name: ${name.trim()}\nEmail: ${email}\n\n${message.trim()}`,
    });

    return NextResponse.json({ success: true });
  } catch {
    console.error("Portfolio contact message could not be sent.");
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
