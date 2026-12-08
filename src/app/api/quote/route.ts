import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, problem, propertyType, city } = body as {
      name?: string;
      phone?: string;
      problem?: string;
      propertyType?: string;
      city?: string;
    };

    if (!phone || phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { ok: false, error: "Valid phone number is required." },
        { status: 400 }
      );
    }

    // Hook point: forward leads to CRM, Supabase, SMTP email, or WhatsApp Business API here.
    return NextResponse.json(
      {
        ok: true,
        lead: {
          name: name || "Customer",
          phone,
          problem: problem || "General Pest Inquiry",
          propertyType: propertyType || "Residential",
          city: city || "Tirupati",
          receivedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
