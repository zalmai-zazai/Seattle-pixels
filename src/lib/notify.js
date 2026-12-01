// lib/notify.js
// Everything that should happen when someone books on the website.
import {
  sendEmail,
  emailTemplates,
  formatPhone,
  DASHBOARD_URL,
  BUSINESS_TZ,
} from "@/lib/emailService";

/**
 * Instant phone push notification through ntfy (free, no account needed).
 * Set NTFY_TOPIC on Vercel to a long, hard-to-guess name and subscribe to the
 * same topic in the ntfy app on your phone.
 */
export const sendPush = async ({ title, message, click, actions = [], priority = 4, tags = [] }) => {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return { success: false, skipped: true, error: "NTFY_TOPIC is not set on the server." };

  const server = (process.env.NTFY_SERVER || "https://ntfy.sh").replace(/\/$/, "");
  try {
    const res = await fetch(server, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, title, message, click, actions, priority, tags }),
    });
    if (!res.ok) throw new Error(`ntfy responded ${res.status}: ${await res.text()}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Push notification failed:", error.message);
    return { success: false, error: error.message };
  }
};

const pushForAppointment = (a, { test = false } = {}) => {
  const digits = String(a.phone || "").replace(/\D/g, "");
  const when = new Date(a.date).toLocaleString("en-US", {
    timeZone: BUSINESS_TZ,
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  const actions = [{ action: "view", label: "Open dashboard", url: DASHBOARD_URL, clear: true }];
  if (digits) actions.push({ action: "view", label: "Call", url: `tel:${digits}` });
  if (a.email) actions.push({ action: "view", label: "Email", url: `mailto:${a.email}` });

  return sendPush({
    title: `${test ? "[TEST] " : ""}New booking: ${a.name}`,
    message: `${when}\n📞 ${formatPhone(a.phone)}\n✉️ ${a.email}\n\n${String(a.message || "").slice(0, 300)}`,
    click: DASHBOARD_URL,
    actions,
    priority: 5,
    tags: ["calendar", "moneybag"],
  });
};

/**
 * Runs all notifications in parallel. Never throws.
 * Returns { adminEmail, clientEmail, push } results for logging/debugging.
 */
export const notifyNewAppointment = async (appointment, { test = false } = {}) => {
  const a = typeof appointment.toObject === "function" ? appointment.toObject() : appointment;
  const adminTo = process.env.ADMIN_EMAIL || process.env.BUSINESS_EMAIL || process.env.GMAIL_USER;

  const [adminEmail, clientEmail, push] = await Promise.allSettled([
    sendEmail(adminTo, emailTemplates.adminNotification, { ...a, replyTo: a.email }),
    test ? Promise.resolve({ success: true, skipped: true }) : sendEmail(a.email, emailTemplates.clientReceived, a),
    pushForAppointment(a, { test }),
  ]).then((results) =>
    results.map((r) => (r.status === "fulfilled" ? r.value : { success: false, error: String(r.reason) }))
  );

  const summary = { adminEmail, clientEmail, push };
  console.log("🔔 Booking notifications:", JSON.stringify(summary));
  return summary;
};
