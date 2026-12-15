export interface BookingEmailPayload {
  id: string;
  propertyTitle: string;
  regionName: string;
  typeName: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  guests: number;
  durationType: "days" | "months";
  durationCount: number;
  checkInDate: string;
  totalAmount: number;
  notes?: string;
  cancelReason?: string;
}

type EmailEventType = "applied" | "confirmed" | "cancelled" | "completed";

function buildEmailTemplate(event: EmailEventType, b: BookingEmailPayload): {
  subject: string;
  html: string;
} {
  const durationText = `${b.durationCount} ${b.durationType === "months" ? "Month(s)" : "Day(s)"}`;
  const amountText = `₹${(b.totalAmount || 0).toLocaleString("en-IN")}`;

  const config: Record<
    EmailEventType,
    { badge: string; badgeBg: string; badgeColor: string; heading: string; intro: string; subject: string; extra?: string }
  > = {
    applied: {
      subject: `PROPVISTA - Booking Request Received (#${b.id})`,
      badge: "PENDING APPROVAL",
      badgeBg: "#fef3c7",
      badgeColor: "#92400e",
      heading: "New Booking Request Received",
      intro: `A new stay booking request has been submitted by <strong>${b.customerName}</strong> and is awaiting admin confirmation.`,
    },
    confirmed: {
      subject: `PROPVISTA - Booking Confirmed ✓ (#${b.id})`,
      badge: "CONFIRMED ✓",
      badgeBg: "#dcfce7",
      badgeColor: "#166534",
      heading: "Your Stay Is Confirmed!",
      intro: `Great news! The booking for <strong>${b.propertyTitle}</strong> has been officially confirmed by our team. We look forward to hosting <strong>${b.customerName}</strong>.`,
    },
    cancelled: {
      subject: `PROPVISTA - Booking Cancelled (#${b.id})`,
      badge: "CANCELLED",
      badgeBg: "#fee2e2",
      badgeColor: "#991b1b",
      heading: "Booking Cancelled",
      intro: `The booking <strong>#${b.id}</strong> for <strong>${b.propertyTitle}</strong> has been cancelled.${b.cancelReason ? `<br/><br/><strong>Reason:</strong> ${b.cancelReason}` : ""} If you wish to reschedule, please contact our team.`,
    },
    completed: {
      subject: `PROPVISTA - Thank You! Share Your Stay Review ★ (#${b.id})`,
      badge: "STAY COMPLETED ★",
      badgeBg: "#dbeafe",
      badgeColor: "#1e40af",
      heading: "How Was Your Stay?",
      intro: `Thank you for choosing <strong>PROPVISTA</strong> for your stay at <strong>${b.propertyTitle}</strong>! We would love to hear your feedback and rating about your experience.`,
      extra: `
        <div style="margin: 22px 0; padding: 18px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; text-align: center;">
          <div style="font-size: 22px; letter-spacing: 6px; color: #eab308; margin-bottom: 8px;">★ ★ ★ ★ ★</div>
          <div style="font-size: 13px; color: #475569;">Reply to this email or message our concierge with your review!</div>
        </div>
      `,
    },
  };

  const c = config[event];

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background: #1E2B48; padding: 24px 28px; color: #ffffff; display: flex; justify-content: space-between; align-items: center;">
        <div style="font-size: 20px; font-weight: 700; letter-spacing: 1.5px;">PROPVISTA</div>
        <div style="font-size: 12px; opacity: 0.8;">#${b.id}</div>
      </div>

      <div style="padding: 28px;">
        <span style="display: inline-block; padding: 5px 12px; border-radius: 999px; font-size: 11px; font-weight: 700; background: ${c.badgeBg}; color: ${c.badgeColor}; margin-bottom: 14px;">
          ${c.badge}
        </span>

        <h2 style="margin: 0 0 10px; font-size: 22px; color: #111827;">${c.heading}</h2>
        <p style="margin: 0 0 22px; font-size: 14px; line-height: 1.6; color: #4b5563;">
          ${c.intro}
        </p>

        ${c.extra || ""}

        <table style="width: 100%; border-collapse: collapse; font-size: 13.5px; color: #374151; background: #f9fafb; border-radius: 8px;">
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Property</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; font-weight: 600; text-align: right;">${b.propertyTitle}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Region</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; text-align: right;">${b.regionName} • ${b.typeName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Guest Name</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; text-align: right;">${b.customerName} (${b.customerPhone})</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Check-in &amp; Duration</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #e5e7eb; text-align: right;">${b.checkInDate} • ${durationText}</td>
          </tr>
          <tr>
            <td style="padding: 12px 14px; font-weight: 700; color: #1E2B48;">Total Amount</td>
            <td style="padding: 12px 14px; font-weight: 700; color: #1E2B48; text-align: right; font-size: 16px;">${amountText}</td>
          </tr>
        </table>

        <p style="margin: 22px 0 0; font-size: 12px; color: #9ca3af; text-align: center;">
          PROPVISTA Luxury Stays • Automated Booking Notification
        </p>
      </div>
    </div>
  `;

  return { subject: c.subject, html };
}

export async function sendBookingNotificationEmail(
  event: EmailEventType,
  booking: BookingEmailPayload
): Promise<void> {
  const resendApiKey = process.env.RESEND_API_KEY;
  const adminEmail = (process.env.ADMIN_EMAIL || "wd28.department@gmail.com").trim();
  if (!resendApiKey || !adminEmail) return;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "PROPVISTA Bookings <onboarding@resend.dev>";
  const { subject, html } = buildEmailTemplate(event, booking);

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [adminEmail],
        subject,
        html,
      }),
    });
  } catch {
    // Do not block booking flow if email fails
  }
}
