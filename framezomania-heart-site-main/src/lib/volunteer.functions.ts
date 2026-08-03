import { createServerFn } from "@tanstack/react-start";
import {
  volunteerRegistrationSchema,
  type VolunteerRegistrationInput,
} from "@/lib/volunteer-schema";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function list(items: string[]) {
  return items.length ? items.map(escapeHtml).join(", ") : "Not provided";
}

export const submitVolunteerRegistration = createServerFn({ method: "POST" })
  .inputValidator((data: VolunteerRegistrationInput) => volunteerRegistrationSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[volunteer] RESEND_API_KEY is missing");
      throw new Error("Email service is not configured.");
    }

    const receivingEmail = process.env.VOLUNTEER_RECEIVING_EMAIL || "framezomania@gmail.com";
    const sender =
      process.env.VOLUNTEER_FROM_EMAIL ||
      "Framezomania Foundation <volunteer@framezomaniafoundation.org>";

    const attachments = [data.photo, data.resume]
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((item) => ({
        filename: item.filename,
        content: item.content,
      }));

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:720px;margin:auto;color:#222;line-height:1.55">
        <h1 style="font-size:24px;margin-bottom:6px">New Volunteer Registration</h1>
        <p style="margin-top:0;color:#666">Submitted through framezomaniafoundation.org</p>
        <hr style="border:0;border-top:1px solid #ddd;margin:24px 0" />
        <h2 style="font-size:18px">Personal Information</h2>
        <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Date of Birth:</strong> ${escapeHtml(data.dateOfBirth)}</p>
        <p><strong>Mobile Number:</strong> ${escapeHtml(data.mobileNumber)}</p>
        <p><strong>WhatsApp Number:</strong> ${escapeHtml(data.whatsappNumber)}</p>
        <p><strong>Email Address:</strong> ${escapeHtml(data.emailAddress)}</p>
        <p><strong>City & State:</strong> ${escapeHtml(data.cityState)}</p>
        <h2 style="font-size:18px;margin-top:28px">Education & Occupation</h2>
        <p><strong>Highest Qualification:</strong> ${escapeHtml(data.highestQualification)}</p>
        <p><strong>Current Occupation:</strong> ${escapeHtml(data.currentOccupation)}</p>
        <h2 style="font-size:18px;margin-top:28px">Volunteer Details</h2>
        <p><strong>Volunteer Type:</strong> ${list(data.volunteerTypes)}</p>
        <p><strong>Skills:</strong> ${list([...data.skills, ...(data.otherSkill ? [`Other: ${data.otherSkill}`] : [])])}</p>
        <p><strong>Areas of Interest:</strong> ${list(data.areasOfInterest)}</p>
        <p><strong>Availability:</strong> ${data.hoursPerWeek} hour(s) per week</p>
        <h2 style="font-size:18px;margin-top:28px">Why they want to volunteer</h2>
        <p style="white-space:pre-wrap">${escapeHtml(data.motivation)}</p>
        <p style="margin-top:28px;color:#666"><strong>Consent:</strong> Agreed to volunteer with Framezomania Foundation.</p>
      </div>`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [receivingEmail],
        reply_to: data.emailAddress,
        subject: `Volunteer Registration – ${data.fullName}`,
        html,
        attachments,
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      console.error("[volunteer] email failed", response.status, details);
      throw new Error("Could not send the registration.");
    }

    return { ok: true as const };
  });
