// pages/api/appointment.js
import connectDB from "../../lib/db.js";
import Appointment from "@/lib/model";
import { sendEmail, emailTemplates } from "@/lib/emailService";
import { notifyNewAppointment } from "@/lib/notify";
import { requireAdmin } from "@/lib/adminAuth";

const VALID_STATUSES = ["pending", "confirmed", "completed", "cancelled"];

export default async function handler(req, res) {
  // ---------- GET: list appointments (dashboard only) ----------
  if (req.method === "GET") {
    if (!requireAdmin(req, res)) return;
    try {
      await connectDB();
      const { status } = req.query;
      const filter = status && status !== "all" ? { status } : {};
      const appointments = await Appointment.find(filter).sort({ date: 1 });
      return res.status(200).json({ appointments });
    } catch (error) {
      console.error("Fetch appointments error:", error);
      return res.status(500).json({ error: "Failed to fetch appointments" });
    }
  }

  // ---------- POST: public booking from the contact form ----------
  if (req.method === "POST") {
    const { name, email, phone, message, date } = req.body || {};

    if (!name?.trim() || !email?.trim() || !phone?.trim() || !message?.trim() || !date) {
      return res.status(400).json({ message: "Please fill in all fields." });
    }

    try {
      await connectDB();

      const appointmentDate = new Date(date);
      if (Number.isNaN(appointmentDate.getTime()) || appointmentDate < new Date()) {
        return res.status(400).json({ message: "Please select a future date and time." });
      }

      const existingAppointment = await Appointment.findOne({
        date: appointmentDate,
        status: { $in: ["pending", "confirmed"] },
      });
      if (existingAppointment) {
        return res.status(400).json({
          message: "This time slot is already booked. Please choose a different time.",
        });
      }

      const newAppointment = new Appointment({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone: phone.trim(),
        message: message.trim(),
        date: appointmentDate,
        status: "pending",
      });
      await newAppointment.save();

      // Email you + push to your phone + "we got it" email to the client.
      // Awaited so it finishes before Vercel freezes the function; never throws.
      await notifyNewAppointment(newAppointment);

      return res.status(201).json({
        message: "Appointment request submitted successfully! We'll confirm via email shortly.",
        appointmentId: newAppointment.appointmentId,
      });
    } catch (error) {
      console.error("Appointment creation error:", error);
      if (error.name === "ValidationError") {
        const first = Object.values(error.errors)[0];
        return res.status(400).json({ message: first?.message || "Please check your details." });
      }
      return res.status(500).json({ message: "Something went wrong. Please try again or call us." });
    }
  }

  // ---------- PUT: change status / notes (dashboard only) ----------
  if (req.method === "PUT") {
    if (!requireAdmin(req, res)) return;
    const { id, status, cancellationReason, notes } = req.body || {};

    if (!id || (!status && notes === undefined)) {
      return res.status(400).json({ success: false, message: "ID and status (or notes) are required!" });
    }
    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    try {
      await connectDB();
      const update = {};
      if (status) update.status = status;
      if (notes !== undefined) update.notes = String(notes).slice(0, 2000);
      if (status === "cancelled" && cancellationReason) update.cancellationReason = cancellationReason;

      const before = await Appointment.findById(id);
      if (!before) {
        return res.status(404).json({ success: false, message: "Appointment not found!" });
      }
      const updatedAppointment = await Appointment.findByIdAndUpdate(id, update, { new: true });

      // Email the client only when the status actually changes to confirmed/cancelled
      let email = null;
      if (status && status !== before.status) {
        if (status === "confirmed") {
          email = await sendEmail(updatedAppointment.email, emailTemplates.confirmation, updatedAppointment.toObject());
        } else if (status === "cancelled") {
          email = await sendEmail(updatedAppointment.email, emailTemplates.cancellation, {
            ...updatedAppointment.toObject(),
            reason: cancellationReason || "",
          });
        }
      }

      const statusText = status ? `Appointment marked as ${status}` : "Notes saved";
      return res.json({
        success: true,
        message:
          email && !email.success
            ? `${statusText}, but the email to the client failed: ${email.error}`
            : email?.success
            ? `${statusText}. Client emailed.`
            : statusText,
        emailSent: email ? email.success : null,
        appointment: updatedAppointment,
      });
    } catch (error) {
      console.error("Update appointment error:", error);
      return res.status(500).json({ success: false, message: "Something went wrong!" });
    }
  }

  // ---------- DELETE: remove (dashboard only) ----------
  if (req.method === "DELETE") {
    if (!requireAdmin(req, res)) return;
    const { id, notifyClient = false } = req.body || {};
    if (!id) {
      return res.status(400).json({ success: false, message: "ID is required!" });
    }

    try {
      await connectDB();
      const appointment = await Appointment.findById(id);
      if (!appointment) {
        return res.status(404).json({ success: false, message: "Appointment not found!" });
      }
      const data = appointment.toObject();
      await Appointment.findByIdAndDelete(id);

      if (notifyClient) {
        await sendEmail(data.email, emailTemplates.cancellation, data);
      }
      return res.json({ success: true, message: "Appointment deleted." });
    } catch (error) {
      console.error("Delete appointment error:", error);
      return res.status(500).json({ success: false, message: "Something went wrong!" });
    }
  }

  res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
