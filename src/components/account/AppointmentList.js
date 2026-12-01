import { useMemo, useState } from "react";
import { toast } from "react-toastify";

const TZ = "America/Los_Angeles";

const STATUS = {
  pending: { label: "Needs confirming", dot: "bg-warning", pill: "bg-warning/15 text-warning border-warning/30" },
  confirmed: { label: "Confirmed", dot: "bg-info", pill: "bg-info/15 text-info border-info/30" },
  completed: { label: "Completed", dot: "bg-success", pill: "bg-success/15 text-success border-success/30" },
  cancelled: { label: "Cancelled", dot: "bg-base-content/40", pill: "bg-base-300 text-base-content/60 border-base-300" },
};

const fmt = (d, opts) => new Date(d).toLocaleString("en-US", { timeZone: TZ, ...opts });

const formatPhone = (p = "") => {
  const d = String(p).replace(/\D/g, "").slice(-10);
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : p;
};

export const relativeTime = (date) => {
  const diff = new Date(date).getTime() - Date.now();
  const abs = Math.abs(diff);
  const mins = Math.round(abs / 60000);
  const hours = Math.round(abs / 3600000);
  const days = Math.round(abs / 86400000);
  const text = mins < 60 ? `${mins} min` : hours < 24 ? `${hours} hr` : `${days} day${days === 1 ? "" : "s"}`;
  if (mins < 1) return "now";
  return diff > 0 ? `in ${text}` : `${text} ago`;
};

function AppointmentCard({ appt, onStatus, onDelete, onSaveNotes, onCancel, busy }) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState(appt.notes || "");
  const s = STATUS[appt.status] || STATUS.pending;
  const digits = String(appt.phone || "").replace(/\D/g, "");
  const upcoming = new Date(appt.date) > new Date();
  const isNew = Date.now() - new Date(appt.createdAt).getTime() < 24 * 3600 * 1000;

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-base-100 shadow-sm transition-all duration-300 hover:shadow-lg ${
        appt.status === "pending" ? "border-warning/40" : "border-base-300"
      }`}
    >
      <div className="flex gap-4 p-4 sm:p-5">
        {/* Date block */}
        <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 py-2 text-primary sm:w-20">
          <span className="text-[11px] font-bold uppercase tracking-wider">{fmt(appt.date, { month: "short" })}</span>
          <span className="text-2xl font-extrabold leading-none sm:text-3xl">{fmt(appt.date, { day: "numeric" })}</span>
          <span className="mt-1 text-[11px] font-semibold">{fmt(appt.date, { weekday: "short" })}</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-lg font-bold text-base-content">{appt.name}</h3>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${s.pill}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
              {s.label}
            </span>
            {isNew && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase text-primary-content">New</span>}
          </div>
          <div className="mt-1 text-sm font-semibold text-base-content/80">
            {fmt(appt.date, { hour: "numeric", minute: "2-digit" })} PT
            <span className="ml-2 font-normal text-base-content/50">
              {relativeTime(appt.date)}
            </span>
          </div>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-base-content/60">
            <span className="truncate">✉️ {appt.email}</span>
            <span>📞 {formatPhone(appt.phone)}</span>
          </div>
          <p className={`mt-2 text-sm text-base-content/70 ${open ? "" : "line-clamp-2"}`}>{appt.message}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 border-t border-base-300 bg-base-200/40 px-4 py-3 sm:px-5">
        <a href={`tel:${digits}`} className="btn btn-sm btn-ghost rounded-lg border border-base-300">📞 Call</a>
        <a href={`sms:${digits}`} className="btn btn-sm btn-ghost rounded-lg border border-base-300">💬 Text</a>
        <a href={`mailto:${appt.email}`} className="btn btn-sm btn-ghost rounded-lg border border-base-300">✉️ Email</a>
        <div className="ml-auto flex flex-wrap gap-2">
          {appt.status === "pending" && (
            <button disabled={busy} onClick={() => onStatus(appt, "confirmed")} className="btn btn-sm btn-primary rounded-lg">
              ✓ Confirm
            </button>
          )}
          {(appt.status === "pending" || appt.status === "confirmed") && !upcoming && (
            <button disabled={busy} onClick={() => onStatus(appt, "completed")} className="btn btn-sm btn-success rounded-lg">
              Done
            </button>
          )}
          <button onClick={() => setOpen((o) => !o)} className="btn btn-sm btn-ghost rounded-lg" aria-expanded={open}>
            {open ? "Less ▲" : "More ▼"}
          </button>
        </div>
      </div>

      {open && (
        <div className="space-y-4 border-t border-base-300 px-4 py-4 sm:px-5">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-base-content/50">Private notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Budget, what they need, follow-up ideas…"
              className="textarea textarea-bordered mt-1 w-full rounded-xl text-sm"
              rows={3}
            />
            <button
              disabled={busy || notes === (appt.notes || "")}
              onClick={() => onSaveNotes(appt, notes)}
              className="btn btn-sm btn-outline btn-primary mt-2 rounded-lg"
            >
              Save notes
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-base-content/50">
            <span>Booked {fmt(appt.createdAt, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} PT</span>
            {appt.appointmentId && <span>· ID {appt.appointmentId}</span>}
            {appt.cancellationReason && <span>· Reason: {appt.cancellationReason}</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            {appt.status === "confirmed" && upcoming && (
              <button disabled={busy} onClick={() => onStatus(appt, "completed")} className="btn btn-sm btn-success btn-outline rounded-lg">
                Mark as done
              </button>
            )}
            {(appt.status === "pending" || appt.status === "confirmed") && (
              <button disabled={busy} onClick={() => onCancel(appt)} className="btn btn-sm btn-warning btn-outline rounded-lg">
                Cancel & email client
              </button>
            )}
            <button disabled={busy} onClick={() => onDelete(appt)} className="btn btn-sm btn-error btn-outline rounded-lg">
              Delete (spam/test)
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

const TABS = [
  { id: "action", label: "Needs action" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
  { id: "cancelled", label: "Cancelled" },
  { id: "all", label: "All" },
];

export default function AppointmentList({ appointments, onChanged, onUnauthorized }) {
  const [tab, setTab] = useState("action");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [reason, setReason] = useState("");

  const groups = useMemo(() => {
    const now = Date.now();
    const q = query.trim().toLowerCase();
    const match = (a) =>
      !q || [a.name, a.email, a.phone, a.message, a.appointmentId].some((v) => String(v || "").toLowerCase().includes(q));
    const list = appointments.filter(match);
    const byDateAsc = (a, b) => new Date(a.date) - new Date(b.date);
    const byDateDesc = (a, b) => new Date(b.date) - new Date(a.date);
    return {
      action: list.filter((a) => a.status === "pending").sort(byDateAsc),
      upcoming: list.filter((a) => a.status === "confirmed" && new Date(a.date) >= now).sort(byDateAsc),
      past: list
        .filter((a) => a.status === "completed" || (a.status === "confirmed" && new Date(a.date) < now))
        .sort(byDateDesc),
      cancelled: list.filter((a) => a.status === "cancelled").sort(byDateDesc),
      all: [...list].sort(byDateDesc),
    };
  }, [appointments, query]);

  const call = async (appt, body, method = "PUT") => {
    setBusyId(appt._id);
    try {
      const res = await fetch("/api/appointment", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: appt._id, ...body }),
      });
      if (res.status === 401) return onUnauthorized();
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");
      if (data.emailSent === false) toast.warning(data.message, { autoClose: 9000 });
      else toast.success(data.message);
      await onChanged();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusyId(null);
    }
  };

  const onStatus = (appt, status) => call(appt, { status });
  const onSaveNotes = (appt, notes) => call(appt, { notes });
  const onDelete = (appt) => {
    if (window.confirm(`Delete ${appt.name}'s booking? This can't be undone. The client is NOT emailed.`)) {
      call(appt, { notifyClient: false }, "DELETE");
    }
  };

  const shown = groups[tab];

  return (
    <div>
      {/* Tabs + search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                tab === t.id ? "bg-primary text-primary-content shadow-md shadow-primary/30" : "bg-base-200 text-base-content/70 hover:bg-base-300"
              }`}
            >
              {t.label}
              <span className={`rounded-full px-2 text-xs ${tab === t.id ? "bg-white/25" : "bg-base-100"}`}>{groups[t.id].length}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, email, phone…"
          className="input input-bordered h-11 w-full rounded-xl lg:w-72"
        />
      </div>

      <div className="mt-5 grid gap-4">
        {shown.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-base-300 py-14 text-center">
            <div className="text-4xl">{tab === "action" ? "🎉" : "📭"}</div>
            <p className="mt-3 font-semibold text-base-content">
              {tab === "action" ? "You're all caught up!" : "Nothing here yet"}
            </p>
            <p className="text-sm text-base-content/60">
              {tab === "action" ? "New bookings will show up here and on your phone." : query ? "Try a different search." : ""}
            </p>
          </div>
        ) : (
          shown.map((appt) => (
            <AppointmentCard
              key={`${appt._id}-${appt.updatedAt}`}
              appt={appt}
              busy={busyId === appt._id}
              onStatus={onStatus}
              onDelete={onDelete}
              onSaveNotes={onSaveNotes}
              onCancel={(a) => {
                setReason("");
                setCancelTarget(a);
              }}
            />
          ))
        )}
      </div>

      {/* Cancel modal */}
      {cancelTarget && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-4 backdrop-blur-sm sm:items-center" onClick={() => setCancelTarget(null)}>
          <div className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold">Cancel {cancelTarget.name}&apos;s consultation?</h3>
            <p className="mt-1 text-sm text-base-content/70">They&apos;ll get a polite email with a link to book a new time.</p>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Optional note for the client (e.g. 'Something came up, please pick another time')"
              className="textarea textarea-bordered mt-4 w-full rounded-xl"
              rows={3}
            />
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setCancelTarget(null)} className="btn btn-ghost rounded-xl">Keep it</button>
              <button
                onClick={() => {
                  const target = cancelTarget;
                  setCancelTarget(null);
                  call(target, { status: "cancelled", cancellationReason: reason.trim() });
                }}
                className="btn btn-warning rounded-xl"
              >
                Cancel & send email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
