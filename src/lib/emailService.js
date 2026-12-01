// lib/emailService.js
import nodemailer from "nodemailer";

export const SITE_URL = (process.env.SITE_URL || "https://www.seattlepixels.com").replace(/\/$/, "");
export const DASHBOARD_URL = `${SITE_URL}/appointments`;
export const BUSINESS_TZ = "America/Los_Angeles";
const PHONE_DISPLAY = "(206) 670-6888";
const PHONE_TEL = "+12066706888";

// Gmail app passwords are often pasted with spaces ("abcd efgh ijkl mnop").
const appPassword = () => (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");

let transporter;
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.GMAIL_USER, pass: appPassword() },
    });
  }
  return transporter;
};

// ---------- helpers ----------
export const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const formatDate = (date) =>
  new Date(date).toLocaleString("en-US", {
    timeZone: BUSINESS_TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

export const formatPhone = (phone = "") => {
  const d = String(phone).replace(/\D/g, "").slice(-10);
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : phone;
};

const row = (label, value) => `
  <tr>
    <td style="padding:10px 0;color:#64748b;font-size:14px;width:130px;vertical-align:top;">${label}</td>
    <td style="padding:10px 0;color:#0f172a;font-size:15px;font-weight:600;">${value}</td>
  </tr>`;

const button = (href, label, primary = true) => `
  <a href="${href}" style="display:inline-block;margin:4px 6px 4px 0;padding:12px 20px;border-radius:10px;font-size:15px;font-weight:700;text-decoration:none;${
    primary
      ? "background:#2563eb;color:#ffffff;"
      : "background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;"
  }">${label}</a>`;

// Table-based layout so it looks right in Gmail, Outlook and phone mail apps.
const layout = ({ preheader = "", badge, badgeColor = "#2563eb", title, body }) => `<!DOCTYPE html>
<html>
<head><meta name="viewport" content="width=device-width, initial-scale=1"><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <span style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(15,23,42,.08);">
        <tr>
          <td style="background:linear-gradient(135deg,#1e40af,#2563eb 55%,#0ea5e9);background-color:#2563eb;padding:28px 28px 24px;">
            <div style="color:#bfdbfe;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;">Seattle Pixels</div>
            ${badge ? `<div style="display:inline-block;margin-top:14px;padding:4px 12px;border-radius:999px;background:${badgeColor};color:#fff;font-size:12px;font-weight:700;border:1px solid rgba(255,255,255,.35);">${badge}</div>` : ""}
            <h1 style="margin:12px 0 0;color:#ffffff;font-size:24px;line-height:1.3;">${title}</h1>
          </td>
        </tr>
        <tr><td style="padding:28px;color:#334155;font-size:15px;line-height:1.6;">${body}</td></tr>
        <tr>
          <td style="padding:20px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px;line-height:1.6;">
            <strong style="color:#0f172a;">Seattle Pixels</strong> · Custom websites for small businesses<br>
            <a href="tel:${PHONE_TEL}" style="color:#2563eb;text-decoration:none;">${PHONE_DISPLAY}</a> ·
            <a href="${SITE_URL}" style="color:#2563eb;text-decoration:none;">seattlepixels.com</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

// ---------- templates ----------
export const emailTemplates = {
  // To you, when someone books on the website
  adminNotification: (a) => {
    const phone = formatPhone(a.phone);
    const digits = String(a.phone || "").replace(/\D/g, "");
    return {
      subject: `New booking: ${a.name} · ${new Date(a.date).toLocaleString("en-US", {
        timeZone: BUSINESS_TZ,
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })}`,
      html: layout({
        preheader: `${a.name} booked a free consultation. Confirm it in your dashboard.`,
        badge: "NEW · WAITING FOR YOU",
        badgeColor: "#f59e0b",
        title: `${escapeHtml(a.name)} booked a consultation`,
        body: `
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid #e2e8f0;margin-bottom:18px;">
            ${row("When", escapeHtml(formatDate(a.date)))}
            ${row("Phone", `<a href="tel:${digits}" style="color:#2563eb;text-decoration:none;">${escapeHtml(phone)}</a>`)}
            ${row("Email", `<a href="mailto:${escapeHtml(a.email)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(a.email)}</a>`)}
            ${row("Booking ID", escapeHtml(a.appointmentId || "-"))}
          </table>
          <div style="font-size:13px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:.05em;">Project details</div>
          <div style="margin:8px 0 22px;padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;white-space:pre-wrap;color:#0f172a;">${escapeHtml(a.message || "No details provided")}</div>
          ${button(DASHBOARD_URL, "Open dashboard to confirm")}
          ${digits ? button(`tel:${digits}`, "Call", false) : ""}
          ${digits ? button(`sms:${digits}`, "Text", false) : ""}
          <p style="margin:18px 0 0;font-size:13px;color:#94a3b8;">Tip: call or text within 5 minutes. Fast replies win more clients.</p>`,
      }),
      text: `NEW BOOKING: ${a.name}

When: ${formatDate(a.date)}
Phone: ${phone}
Email: ${a.email}
Booking ID: ${a.appointmentId || "-"}

Project details:
${a.message || "No details provided"}

Confirm it here: ${DASHBOARD_URL}`,
    };
  },

  // To the client, right after they book (so they know it went through)
  clientReceived: (a) => ({
    subject: `We got your request, ${String(a.name || "").split(" ")[0]}! | Seattle Pixels`,
    html: layout({
      preheader: "Thanks for booking. We'll confirm your time shortly.",
      badge: "REQUEST RECEIVED",
      title: `Thanks, ${escapeHtml(String(a.name || "").split(" ")[0])}! We got your request.`,
      body: `
        <p style="margin:0 0 16px;">Thanks for booking a free website consultation with Seattle Pixels. We'll review your request and send a confirmation shortly, usually within a few hours.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eff6ff;border-radius:12px;padding:6px 18px;margin:0 0 18px;">
          ${row("Requested time", escapeHtml(formatDate(a.date)))}
          ${row("Booking ID", escapeHtml(a.appointmentId || "-"))}
        </table>
        <p style="margin:0 0 6px;font-weight:700;color:#0f172a;">What happens next</p>
        <ol style="margin:0 0 18px;padding-left:20px;">
          <li>We confirm your time by email.</li>
          <li>We have a short, friendly call about your business.</li>
          <li>You get a clear quote. No pressure, no obligation.</li>
        </ol>
        <p style="margin:0 0 18px;">Need to change something? Just reply to this email or call us.</p>
        ${button(`tel:${PHONE_TEL}`, `Call ${PHONE_DISPLAY}`, false)}`,
    }),
    text: `Thanks, ${a.name}! We got your request.

Requested time: ${formatDate(a.date)}
Booking ID: ${a.appointmentId || "-"}

We'll confirm your time by email shortly. Need to change something? Reply to this email or call ${PHONE_DISPLAY}.

Seattle Pixels · ${SITE_URL}`,
  }),

  // To the client, when you press Confirm
  confirmation: (a) => ({
    subject: `Confirmed: your consultation on ${new Date(a.date).toLocaleDateString("en-US", {
      timeZone: BUSINESS_TZ,
      month: "short",
      day: "numeric",
    })} | Seattle Pixels`,
    html: layout({
      preheader: `You're booked for ${formatDate(a.date)}.`,
      badge: "CONFIRMED",
      badgeColor: "#10b981",
      title: "Your consultation is confirmed",
      body: `
        <p style="margin:0 0 16px;">Hi ${escapeHtml(a.name)}, you're all set. We're looking forward to talking about your website.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eff6ff;border-radius:12px;padding:6px 18px;margin:0 0 18px;">
          ${row("Date & time", escapeHtml(formatDate(a.date)))}
          ${row("Length", "About 30 minutes")}
          ${row("Booking ID", escapeHtml(a.appointmentId || "-"))}
        </table>
        <p style="margin:0 0 6px;font-weight:700;color:#0f172a;">What we'll cover</p>
        <ul style="margin:0 0 18px;padding-left:20px;">
          <li>Your business, goals and customers</li>
          <li>Design ideas and the pages you need</li>
          <li>Timeline and a clear price</li>
        </ul>
        <p style="margin:0 0 18px;">No preparation needed. Just bring your ideas! Need to reschedule? Reply to this email or call us.</p>
        ${button(`tel:${PHONE_TEL}`, `Call ${PHONE_DISPLAY}`, false)}`,
    }),
    text: `Your consultation is confirmed!

Hi ${a.name},
Date & time: ${formatDate(a.date)}
Length: about 30 minutes
Booking ID: ${a.appointmentId || "-"}

Need to reschedule? Reply to this email or call ${PHONE_DISPLAY}.

Seattle Pixels · ${SITE_URL}`,
  }),

  // To the client, when you cancel
  cancellation: (a) => ({
    subject: `Your consultation was cancelled | Seattle Pixels`,
    html: layout({
      preheader: "Your consultation has been cancelled. Book a new time anytime.",
      badge: "CANCELLED",
      badgeColor: "#64748b",
      title: "Your consultation was cancelled",
      body: `
        <p style="margin:0 0 16px;">Hi ${escapeHtml(a.name)}, your consultation for <strong>${escapeHtml(formatDate(a.date))}</strong> has been cancelled.</p>
        ${a.reason ? `<p style="margin:0 0 16px;padding:12px 16px;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;"><strong>Note:</strong> ${escapeHtml(a.reason)}</p>` : ""}
        <p style="margin:0 0 18px;">We'd still love to help with your website. Pick a new time whenever it suits you.</p>
        ${button(`${SITE_URL}/contact-us`, "Book a new time")}
        ${button(`tel:${PHONE_TEL}`, "Call us", false)}`,
    }),
    text: `Your consultation was cancelled.

Hi ${a.name}, your consultation for ${formatDate(a.date)} has been cancelled.
${a.reason ? `Note: ${a.reason}\n` : ""}
Book a new time: ${SITE_URL}/contact-us or call ${PHONE_DISPLAY}.`,
  }),
};

// ---------- send ----------
export const emailConfigured = () =>
  Boolean(process.env.GMAIL_USER && appPassword());

/**
 * Sends an email. Never throws: returns { success, messageId?, error? }
 * so one failed email never breaks a booking.
 */
export const sendEmail = async (to, template, data) => {
  if (!emailConfigured()) {
    const error = "Email is not set up: GMAIL_USER and/or GMAIL_APP_PASSWORD are missing on the server.";
    console.error("❌", error);
    return { success: false, error };
  }
  if (!to) {
    const error = "No recipient address (is ADMIN_EMAIL set on the server?).";
    console.error("❌", error);
    return { success: false, error };
  }

  try {
    const content = template(data);
    const info = await getTransporter().sendMail({
      from: `"Seattle Pixels" <${process.env.GMAIL_USER}>`,
      to,
      subject: content.subject,
      html: content.html,
      text: content.text,
      replyTo: data?.replyTo || process.env.BUSINESS_EMAIL || process.env.GMAIL_USER,
    });
    console.log("✅ Email sent:", info.messageId, "→", to);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    let message = error.message;
    if (error.code === "EAUTH" || /535|Username and Password not accepted/i.test(message)) {
      message =
        "Gmail rejected the login. Create a new Google App Password for GMAIL_USER and update GMAIL_APP_PASSWORD on Vercel.";
    }
    console.error("❌ Email failed:", error.code || "", error.message);
    return { success: false, error: message };
  }
};
