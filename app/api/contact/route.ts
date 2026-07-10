import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      clientName,
      email,
      eventType,
      names,
      addOns,
      colourTheme,
      businessName,
      notes,
    } = body;

    if (!clientName || !email || !eventType) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const addOnList =
      Array.isArray(addOns) && addOns.length > 0
        ? addOns.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
        : "<li>None selected</li>";

    const { data, error } = await resend.emails.send({
      from: "EventStack Enquiries <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL!],
      replyTo: email,
      subject: `New EventStack enquiry — ${eventType}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #294a33; line-height: 1.6;">
          <h1 style="color: #24452e;">New EventStack Enquiry</h1>

          <p><strong>Name:</strong> ${escapeHtml(clientName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Type of event:</strong> ${escapeHtml(eventType)}</p>
          <p><strong>Names:</strong> ${escapeHtml(names || "Not provided")}</p>
          <p><strong>Colour theme / inspiration:</strong> ${escapeHtml(
            colourTheme || "Not provided"
          )}</p>
          <p><strong>Business name:</strong> ${escapeHtml(
            businessName || "Not applicable"
          )}</p>

          <p><strong>Selected add-ons:</strong></p>
          <ul>${addOnList}</ul>

          <p><strong>Additional notes:</strong></p>
          <p>${escapeHtml(notes || "No additional notes").replaceAll(
            "\n",
            "<br />"
          )}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { error: "The enquiry could not be sent." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Contact route error:", error);

    return NextResponse.json(
      { error: "Something went wrong while sending the enquiry." },
      { status: 500 }
    );
  }
}