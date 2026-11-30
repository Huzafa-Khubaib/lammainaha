import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const lead = parsed.data;

    // TODO: Hook up delivery — pick one:
    // 1) Resend email: await resend.emails.send({ ... })
    // 2) Google Sheets / webhook: await fetch(process.env.LEAD_WEBHOOK_URL!, { ... })
    // 3) CRM API insert
    console.info("[lead]", {
      fullName: lead.fullName,
      email: lead.email,
      phone: lead.phone,
      website: lead.website || null,
      locale: lead.locale ?? "ar",
      at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
