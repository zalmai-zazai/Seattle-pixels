// pages/appointments.js — private dashboard for consultation bookings
import Head from "next/head";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import AppointmentList, { relativeTime } from "@/components/account/AppointmentList";

const TZ = "America/Los_Angeles";
const REFRESH_MS = 30000;

function playChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    [880, 1318.5].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.18);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + i * 0.18 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.18 + 0.5);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + i * 0.18);
      o.stop(ctx.currentTime + i * 0.18 + 0.55);
    });
  } catch (e) {}
}

function exportCsv(appointments) {
  const cols = ["appointmentId", "status", "date", "name", "email", "phone", "message", "notes", "createdAt"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [
    cols.join(","),
    ...appointments.map((a) =>
      cols
        .map((c) =>
          esc(c === "date" || c === "createdAt" ? new Date(a[c]).toLocaleString("en-US", { timeZone: TZ }) : a[c])
        )
        .join(",")
    ),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `seattle-pixels-appointments-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function LoginScreen({ onLoggedIn }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      onLoggedIn();
    } catch (err) {
      setError(err.message);
      setPassword("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-base-300 bg-base-100 p-7 shadow-2xl shadow-primary/10">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-sky-500 text-white shadow-lg">
          <span className="material-symbols-outlined">lock</span>
        </div>
        <h1 className="mt-4 text-center text-2xl font-extrabold">Appointments</h1>
        <p className="mt-1 text-center text-sm text-base-content/60">Enter your admin password</p>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input input-bordered mt-6 h-12 w-full rounded-xl"
          placeholder="Password"
          required
          autoFocus
        />
        {error && <p className="mt-3 rounded-lg bg-error/10 px-3 py-2 text-sm text-error">{error}</p>}
        <button disabled={loading} className="btn btn-primary mt-4 h-12 w-full rounded-xl text-base">
          {loading ? <span className="loading loading-spinner loading-sm" /> : "Log in"}
        </button>
        <p className="mt-4 text-center text-xs text-base-content/50">You&apos;ll stay logged in on this device for 30 days.</p>
      </form>
    </div>
  );
}

function NotificationsPanel() {
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState(null);
  const [desktop, setDesktop] = useState("default");

  useEffect(() => {
    if (typeof Notification !== "undefined") setDesktop(Notification.permission);
    else setDesktop("unsupported");
  }, []);

  const enableDesktop = async () => {
    if (typeof Notification === "undefined") return;
    const p = await Notification.requestPermission();
    setDesktop(p);
    if (p === "granted") new Notification("Alerts are on", { body: "You'll get a pop-up when a new booking arrives while this dashboard is open." });
  };

  const sendTest = async () => {
    setTesting(true);
    setResult(null);
    try {
      const res = await fetch("/api/admin/test-notification", { method: "POST" });
      setResult(await res.json());
    } catch (e) {
      setResult({ error: e.message });
    } finally {
      setTesting(false);
    }
  };

  const Line = ({ label, r, hint }) => (
    <li className="flex items-start gap-2 text-sm">
      <span>{r?.success ? "✅" : r?.skipped ? "⚪" : "❌"}</span>
      <span>
        <strong>{label}:</strong>{" "}
        {r?.success ? "Sent" : r?.error || "Not sent"}
        {!r?.success && hint && <span className="block text-base-content/60">{hint}</span>}
      </span>
    </li>
  );

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
          <span className="material-symbols-outlined">notifications_active</span>
        </span>
        <div>
          <h2 className="font-bold">New booking alerts</h2>
          <p className="text-sm text-base-content/60">Email, phone push, and pop-ups here</p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <button onClick={sendTest} disabled={testing} className="btn btn-primary rounded-xl">
          {testing ? <span className="loading loading-spinner loading-sm" /> : "Send me a test alert"}
        </button>
        <button
          onClick={enableDesktop}
          disabled={desktop === "granted" || desktop === "unsupported"}
          className="btn btn-outline rounded-xl"
        >
          {desktop === "granted" ? "✓ Pop-ups on" : desktop === "unsupported" ? "Pop-ups not supported" : "Turn on pop-ups"}
        </button>
      </div>

      {result && (
        <div className="mt-4 rounded-xl bg-base-200/70 p-4">
          {result.error ? (
            <p className="text-sm text-error">{result.error}</p>
          ) : (
            <ul className="space-y-2">
              <Line
                label="Email to you"
                r={result.results?.adminEmail}
                hint={!result.setup?.gmailAppPassword ? "Add GMAIL_USER, GMAIL_APP_PASSWORD and ADMIN_EMAIL in Vercel → Settings → Environment Variables, then redeploy." : null}
              />
              <Line
                label="Phone push"
                r={result.results?.push}
                hint={!result.setup?.ntfyTopic ? "Add NTFY_TOPIC in Vercel and subscribe to it in the ntfy app." : null}
              />
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default function AppointmentsPage() {
  const [auth, setAuth] = useState("checking"); // checking | in | out
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const knownIds = useRef(null);

  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch("/api/appointment", { cache: "no-store" });
      if (res.status === 401) {
        setAuth("out");
        return;
      }
      if (!res.ok) throw new Error("Couldn't load appointments");
      const data = await res.json();
      const list = data.appointments || [];

      // Alert on brand-new bookings that arrived while the dashboard is open
      if (knownIds.current) {
        const fresh = list.filter((a) => !knownIds.current.has(a._id));
        fresh.forEach((a) => {
          toast.info(`🔔 New booking: ${a.name}`, { autoClose: 10000 });
          if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            new Notification(`New booking: ${a.name}`, { body: `${a.phone} · ${a.email}`, tag: a._id });
          }
        });
        if (fresh.length) playChime();
      }
      knownIds.current = new Set(list.map((a) => a._id));
      setAppointments(list);
      setAuth("in");
      setLastUpdated(new Date());
    } catch (e) {
      if (!silent) toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Auto-refresh while logged in and the tab is visible
  useEffect(() => {
    if (auth !== "in") return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") load({ silent: true });
    }, REFRESH_MS);
    const onFocus = () => load({ silent: true });
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(id);
      window.removeEventListener("focus", onFocus);
    };
  }, [auth, load]);

  // Show pending count in the browser tab title
  const pending = appointments.filter((a) => a.status === "pending").length;

  const stats = useMemo(() => {
    const now = new Date();
    const todayKey = now.toLocaleDateString("en-US", { timeZone: TZ });
    const weekAhead = now.getTime() + 7 * 86400000;
    const active = appointments.filter((a) => a.status === "pending" || a.status === "confirmed");
    const next = active.filter((a) => new Date(a.date) > now).sort((a, b) => new Date(a.date) - new Date(b.date))[0];
    return {
      pending,
      today: active.filter((a) => new Date(a.date).toLocaleDateString("en-US", { timeZone: TZ }) === todayKey).length,
      week: active.filter((a) => new Date(a.date) >= now && new Date(a.date).getTime() <= weekAhead).length,
      completed: appointments.filter((a) => a.status === "completed").length,
      next,
    };
  }, [appointments, pending]);

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    knownIds.current = null;
    setAppointments([]);
    setAuth("out");
  };

  return (
    <>
      <Head>
        <title>{pending ? `(${pending}) ` : ""}Appointments | Seattle Pixels</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      {auth === "checking" && (
        <div className="flex min-h-[70vh] items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      )}

      {auth === "out" && <LoginScreen onLoggedIn={() => load()} />}

      {auth === "in" && (
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-5">
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-primary">
                {new Date().toLocaleDateString("en-US", { timeZone: TZ, weekday: "long", month: "long", day: "numeric" })}
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Appointments</h1>
              <p className="mt-1 text-sm text-base-content/60">
                {lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })} · refreshes every 30s` : ""}
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => load()} disabled={loading} className="btn btn-sm btn-ghost rounded-lg border border-base-300" aria-label="Refresh">
                {loading ? <span className="loading loading-spinner loading-xs" /> : <span className="material-symbols-outlined text-[18px]">refresh</span>}
              </button>
              <button onClick={() => exportCsv(appointments)} className="btn btn-sm btn-ghost rounded-lg border border-base-300">
                <span className="material-symbols-outlined text-[18px]">download</span> CSV
              </button>
              <button onClick={logout} className="btn btn-sm btn-ghost rounded-lg border border-base-300">
                <span className="material-symbols-outlined text-[18px]">logout</span>
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: "Needs confirming", value: stats.pending, icon: "pending_actions", tone: stats.pending ? "from-amber-500 to-orange-500" : "from-slate-400 to-slate-500" },
              { label: "Today", value: stats.today, icon: "today", tone: "from-blue-600 to-sky-500" },
              { label: "Next 7 days", value: stats.week, icon: "date_range", tone: "from-indigo-600 to-blue-500" },
              { label: "Completed", value: stats.completed, icon: "task_alt", tone: "from-emerald-500 to-teal-500" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-base-content/60">{s.label}</span>
                  <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${s.tone} text-white`}>
                    <span className="material-symbols-outlined text-[20px]">{s.icon}</span>
                  </span>
                </div>
                <div className="mt-2 text-3xl font-extrabold">{s.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {/* Next up */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500 p-5 text-white shadow-lg shadow-blue-600/20 lg:col-span-2">
              <p className="text-sm font-semibold text-white/80">Next up</p>
              {stats.next ? (
                <>
                  <h2 className="mt-1 text-2xl font-extrabold">{stats.next.name}</h2>
                  <p className="mt-1 text-white/90">
                    {new Date(stats.next.date).toLocaleString("en-US", { timeZone: TZ, weekday: "long", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} PT
                    <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold">{relativeTime(stats.next.date)}</span>
                    {stats.next.status === "pending" && <span className="ml-2 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-amber-950">not confirmed</span>}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={`tel:${String(stats.next.phone).replace(/\D/g, "")}`} className="btn btn-sm rounded-lg border-0 bg-white text-blue-700 hover:bg-white/90">📞 Call</a>
                    <a href={`sms:${String(stats.next.phone).replace(/\D/g, "")}`} className="btn btn-sm rounded-lg border border-white/50 bg-transparent text-white hover:bg-white/10">💬 Text</a>
                    <a href={`mailto:${stats.next.email}`} className="btn btn-sm rounded-lg border border-white/50 bg-transparent text-white hover:bg-white/10">✉️ Email</a>
                  </div>
                </>
              ) : (
                <p className="mt-2 text-lg font-semibold">No upcoming consultations yet.</p>
              )}
            </div>

            <NotificationsPanel />
          </div>

          <div className="mt-8">
            <AppointmentList appointments={appointments} onChanged={() => load({ silent: true })} onUnauthorized={() => setAuth("out")} />
          </div>
        </div>
      )}
    </>
  );
}
