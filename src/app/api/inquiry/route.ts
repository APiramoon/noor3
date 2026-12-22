import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { inquiryApiSchema, type InquiryApiResponse } from "@/lib/inquiry-schema";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const parsed = inquiryApiSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  const referenceId = `NR-RFQ-${dateStamp}-${suffix}`;
  const receivedAt = new Date().toISOString();

  // Mock persistence hook: wire CRM / SMTP / database transport here in production.
  const responsePayload: InquiryApiResponse = {
    ok: true,
    referenceId,
    receivedAt,
    serviceScope: parsed.data.serviceScope,
    message: "Inquiry logged (mock endpoint — configure production transport).",
  };

  return NextResponse.json(responsePayload, { status: 201 });
}
