// Sends a test booking alert to you (email + phone push) and reports exactly what worked.
import { requireAdmin } from "@/lib/adminAuth";
import { notifyNewAppointment } from "@/lib/notify";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end();
  }
  if (!requireAdmin(req, res)) return;

  const fake = {
    name: "Test Customer",
    email: process.env.ADMIN_EMAIL || process.env.GMAIL_USER || "test@example.com",
    phone: "2065550123",
    message: "This is a test booking alert from your Seattle Pixels dashboard. If you see this, notifications work!",
    date: new Date(Date.now() + 24 * 60 * 60 * 1000),
    appointmentId: "SP-TEST",
  };

  const results = await notifyNewAppointment(fake, { test: true });
  return res.status(200).json({
    results,
    setup: {
      gmailUser: Boolean(process.env.GMAIL_USER),
      gmailAppPassword: Boolean(process.env.GMAIL_APP_PASSWORD),
      adminEmail: Boolean(process.env.ADMIN_EMAIL),
      ntfyTopic: Boolean(process.env.NTFY_TOPIC),
      customAdminPassword: Boolean(process.env.ADMIN_PASSWORD),
    },
  });
}
