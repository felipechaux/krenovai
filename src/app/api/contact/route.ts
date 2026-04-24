import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  company?: string;
  email: string;
  service?: string;
  message: string;
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, email, message } = body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 422 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 422 });
  }

  // Forward to n8n webhook when configured
  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          submittedAt: new Date().toISOString(),
          source: "krenovai-website",
        }),
      });
      if (!webhookRes.ok) {
        console.error("n8n webhook error:", webhookRes.status, await webhookRes.text());
      }
    } catch (err) {
      console.error("Failed to reach n8n webhook:", err);
    }
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
