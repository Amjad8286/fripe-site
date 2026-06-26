import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  company: z.string().min(2),
  email: z.string().email(),
  country: z.string().min(2),
  product: z.string().min(1),
  type: z.enum(["quote", "sample", "partner"]),
  quantity: z.string().optional(),
  message: z.string().max(1200).optional(),
  website: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: parsed.error.flatten() }, { status: 400 });
  }
  if (parsed.data.website) {
    // Honeypot tripped — pretend success, drop silently.
    return NextResponse.json({ ok: true });
  }

  // TODO (production): route the lead to email / CRM / WhatsApp.
  //   - Email via Resend / SendGrid to sales@fripe.uk (and cc fripe.uk@gmail.com)
  //   - Optionally forward to WhatsApp Business / a Google Sheet
  //   - Send the enquirer an auto-reply confirming receipt
  // Example:
  //   await resend.emails.send({ to: "sales@fripe.uk", subject: `RFQ: ${parsed.data.product}`, ... });
  console.log("[RFQ]", parsed.data);

  return NextResponse.json({ ok: true });
}
