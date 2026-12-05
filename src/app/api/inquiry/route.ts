import { NextResponse } from "next/server";

type InquiryBody = {
  type?: string;
  name?: string;
  email?: string;
  phone?: string;
  organization?: string;
  reason?: string;
  amount?: string;
  message?: string;
  company_website?: string;
};

export async function POST(request: Request) {
  let body: InquiryBody;

  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: real visitors never see this field, so a value means a bot.
  if (String(body.company_website ?? "").trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const type = body.type === "donate" ? "donate" : "contact";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  // Placeholder persistence until email/CRM integration is connected.
  console.info("[AHERO inquiry]", {
    type,
    name,
    email,
    phone: body.phone ?? "",
    organization: body.organization ?? "",
    reason: body.reason ?? "",
    amount: body.amount ?? "",
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
