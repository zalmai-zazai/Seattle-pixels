import { checkPassword, setAdminCookie, clearAdminCookie, isAdmin } from "@/lib/adminAuth";

// Small delay on failed attempts slows down password guessing.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ authenticated: isAdmin(req) });
  }
  if (req.method === "POST") {
    const { password } = req.body || {};
    if (!checkPassword(password)) {
      await wait(800);
      return res.status(401).json({ success: false, message: "Wrong password. Please try again." });
    }
    setAdminCookie(res);
    return res.status(200).json({ success: true });
  }
  if (req.method === "DELETE") {
    clearAdminCookie(res);
    return res.status(200).json({ success: true });
  }
  res.setHeader("Allow", ["GET", "POST", "DELETE"]);
  return res.status(405).end();
}
