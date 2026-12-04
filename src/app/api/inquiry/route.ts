import { NextResponse } from "next/server";
import { z } from "zod";
import { emailLayout, escapeHtml, isEmailConfigured, recipientsFor, sendMail, type InquiryType } from "@/lib/email";
import { getAgent, getProperty, formatPrice } from "@/lib/properties";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const str = (max = 200) => z.string().trim().max(max).optional().default("");
const name = z.string().trim().min(2, "Please enter your name").max(120);
const email = z.string().trim().email("Please enter a valid email address").max(200);
const phone = z.string().trim().min(7, "Please enter a valid phone number").max(40);

const common = {
  company_website: str(200), // honeypot
  pageUrl: str(500),
};

const schema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("viewing"),
    name,
    email,
    phone,
    propertySlug: str(120),
    preferredDate: z.string().trim().min(1, "Please choose a date").max(20),
    preferredTime: str(20),
    viewingType: str(20),
    financing: str(5),
    message: str(3000),
    ...common,
  }),
  z.object({
    type: z.literal("contact"),
    name,
    email,
    phone: str(40),
    interest: str(60),
    budget: str(40),
    message: z.string().trim().min(5, "Please add a short message").max(5000),
    ...common,
  }),
  z.object({
    type: z.literal("valuation"),
    name,
    email,
    phone,
    address: z.string().trim().min(5, "Please enter the property address").max(300),
    city: str(120),
    propertyType: str(60),
    beds: str(10),
    timeline: str(60),
    message: str(3000),
    ...common,
  }),
  z.object({
    type: z.literal("newsletter"),
    email,
    name: str(120),
    ...common,
  }),
]);

/* Simple in-memory rate limit: 6 submissions per IP per 10 minutes. */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

const labels: Record<InquiryType, string> = {
  viewing: "Viewing request",
  contact: "General inquiry",
  valuation: "Valuation request",
  newsletter: "Newsletter signup",
};

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please call us or try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json({ error: first?.message || "Please check the form and try again." }, { status: 400 });
  }
  const data = parsed.data;

  // Bots fill the hidden field; pretend success and drop it.
  if (data.company_website) return NextResponse.json({ ok: true });

  const to = recipientsFor(data.type);
  const first = escapeHtml((data.name || "").split(" ")[0] || "there");
  const cc: string[] = [];
  let subject = `${labels[data.type]} · ${site.shortName}`;
  let rows: [string, string][] = [];
  let clientHeading = "";
  let clientIntro = "";

  if (data.type === "viewing") {
    const property = data.propertySlug ? getProperty(data.propertySlug) : undefined;
    const agent = property ? getAgent(property.agentId) : undefined;
    if (agent && process.env.CC_LISTING_AGENT === "true") cc.push(agent.email);
    subject = `Viewing request: ${property ? property.title : "Property search"} · ${data.name}`;
    rows = [
      ["Property", property ? `${property.title}, ${property.city} ${property.state} (${formatPrice(property.price)})` : "Not chosen yet, needs help finding a home"],
      ["Listing agent", agent ? `${agent.name} · ${agent.email}` : ""],
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Preferred date", data.preferredDate],
      ["Preferred time", data.preferredTime],
      ["Viewing type", data.viewingType],
      ["Mortgage intro", data.financing === "yes" ? "Yes, wants a mortgage advisor" : ""],
      ["Message", data.message],
      ["Submitted from", data.pageUrl],
    ];
    clientHeading = "Your private viewing request";
    clientIntro = `Thank you, ${first}. We've received your request${property ? ` to view <strong>${property.title}</strong>` : ""} and an advisor will confirm your appointment within two business hours.`;
  } else if (data.type === "contact") {
    subject = `New inquiry (${data.interest || "General"}) · ${data.name}`;
    rows = [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Interested in", data.interest],
      ["Budget", data.budget],
      ["Message", data.message],
      ["Submitted from", data.pageUrl],
    ];
    clientHeading = "We've received your message";
    clientIntro = `Thank you, ${first}. The right Keystone Crest advisor will be in touch within one business day, often much sooner.`;
  } else if (data.type === "valuation") {
    subject = `Valuation request: ${data.address} · ${data.name}`;
    rows = [
      ["Address", data.address],
      ["City & state", data.city],
      ["Property type", data.propertyType],
      ["Bedrooms", data.beds],
      ["Timeline", data.timeline],
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Notes", data.message],
      ["Submitted from", data.pageUrl],
    ];
    clientHeading = "Your valuation is underway";
    clientIntro = `Thank you, ${first}. A senior advisor is preparing a confidential market valuation for your home and will contact you within one business day.`;
  } else {
    subject = `Newsletter signup · ${data.email}`;
    rows = [
      ["Email", data.email],
      ["Name", data.name],
      ["Submitted from", data.pageUrl],
    ];
    clientHeading = "Welcome to the inner circle";
    clientIntro = "You'll now receive private previews of new listings before they reach the open market, along with our quarterly luxury market report.";
  }

  const text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");

  if (!isEmailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[inquiry] Email not configured. Would send to ${to.join(", ")}\n${subject}\n${text}\n`);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[inquiry] SMTP settings are missing. Set SMTP_HOST, SMTP_USER and SMTP_PASS.");
    return NextResponse.json({ error: `We couldn't send your request right now. Please call ${site.phone}.` }, { status: 500 });
  }

  try {
    await sendMail({
      to,
      cc,
      replyTo: data.email,
      subject,
      text,
      html: emailLayout({ heading: labels[data.type], intro: "A new lead just came in from the website. Reply to this email to respond directly.", rows }),
    });

    if (process.env.SEND_AUTOREPLY !== "false") {
      await sendMail({
        to: [data.email],
        replyTo: to[0],
        subject: `${clientHeading} · ${site.name}`,
        text: `${clientIntro.replace(/<[^>]+>/g, "")}\n\n${site.name}\n${site.phone}`,
        html: emailLayout({
          heading: clientHeading,
          intro: clientIntro,
          rows: data.type === "newsletter" ? [] : rows.filter(([k]) => k !== "Submitted from" && k !== "Listing agent"),
          cta: { label: "Browse the collection", href: `${site.url}/properties` },
        }),
      }).catch((err) => console.error("[inquiry] auto-reply failed", err));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[inquiry] send failed", err);
    return NextResponse.json({ error: `We couldn't send your request right now. Please call ${site.phone}.` }, { status: 500 });
  }
}
