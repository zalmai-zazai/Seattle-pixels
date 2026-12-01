// lib/adminAuth.js
// Server-side protection for the /appointments dashboard and its API.
// The password lives in the ADMIN_PASSWORD environment variable (set it on Vercel).
import crypto from "crypto";

const COOKIE_NAME = "sp_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

// Fallback keeps the old dashboard password working until ADMIN_PASSWORD is set.
const getPassword = () => process.env.ADMIN_PASSWORD || "seattlepixels2024";

const makeToken = () =>
  crypto.createHmac("sha256", getPassword()).update("sp-admin-session-v1").digest("hex");

const safeEqual = (a, b) => {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
};

export const checkPassword = (password) => safeEqual(password || "", getPassword());

export const isAdmin = (req) => {
  const raw = req.headers.cookie || "";
  const match = raw.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (!match) return false;
  return safeEqual(decodeURIComponent(match.slice(COOKIE_NAME.length + 1)), makeToken());
};

const cookieFlags = () =>
  `Path=/; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;

export const setAdminCookie = (res) => {
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=${makeToken()}; Max-Age=${MAX_AGE_SECONDS}; ${cookieFlags()}`);
};

export const clearAdminCookie = (res) => {
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=; Max-Age=0; ${cookieFlags()}`);
};

/** Returns true if allowed; otherwise sends 401 and returns false. */
export const requireAdmin = (req, res) => {
  if (isAdmin(req)) return true;
  res.status(401).json({ success: false, message: "Please log in to the dashboard." });
  return false;
};
