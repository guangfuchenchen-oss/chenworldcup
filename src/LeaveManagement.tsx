import { useState } from "react";

type LeaveStatus = "pending" | "approved" | "rejected";
type LeaveType = "Annual" | "Sick" | "Unpaid" | "Maternity/Paternity";

interface LeaveRequest {
  id: number;
  employee: string;
  department: string;
  type: LeaveType;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
  comment?: string;
}

const initialRequests: LeaveRequest[] = [
  {
    id: 1,
    employee: "Alice Johnson",
    department: "Engineering",
    type: "Annual",
    from: "2026-07-01",
    to: "2026-07-05",
    days: 5,
    reason: "Family vacation",
    status: "pending",
    appliedOn: "2026-06-20",
  },
  {
    id: 2,
    employee: "Bob Smith",
    department: "Marketing",
    type: "Sick",
    from: "2026-06-28",
    to: "2026-06-29",
    days: 2,
    reason: "Flu recovery",
    status: "pending",
    appliedOn: "2026-06-27",
  },
  {
    id: 3,
    employee: "Carol White",
    department: "Finance",
    type: "Maternity/Paternity",
    from: "2026-08-01",
    to: "2026-10-31",
    days: 90,
    reason: "Maternity leave",
    status: "approved",
    appliedOn: "2026-06-15",
    comment: "Approved. Congratulations!",
  },
  {
    id: 4,
    employee: "David Lee",
    department: "Engineering",
    type: "Unpaid",
    from: "2026-07-10",
    to: "2026-07-11",
    days: 2,
    reason: "Personal errands",
    status: "rejected",
    appliedOn: "2026-06-18",
    comment: "Team bandwidth too low during this period.",
  },
];

const statusColor: Record<LeaveStatus, string> = {
  pending: "#f59e0b",
  approved: "#10b981",
  rejected: "#ef4444",
};

const typeColor: Record<LeaveType, string> = {
  Annual: "#6366f1",
  Sick: "#f97316",
  Unpaid: "#6b7280",
  "Maternity/Paternity": "#ec4899",
};

export default function LeaveManagement() {
  const [requests, setRequests] = useState<LeaveRequest[]>(initialRequests);
  const [filter, setFilter] = useState<LeaveStatus | "all">("all");
  const [selected, setSelected] = useState<LeaveRequest | null>(null);
  const [comment, setComment] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    employee: "",
    department: "",
    type: "Annual" as LeaveType,
    from: "",
    to: "",
    reason: "",
  });

  const filtered = requests.filter(r => filter === "all" || r.status === filter);

  const counts = {
    all: requests.length,
    pending: requests.filter(r => r.status === "pending").length,
    approved: requests.filter(r => r.status === "approved").length,
    rejected: requests.filter(r => r.status === "rejected").length,
  };

  function act(id: number, status: "approved" | "rejected") {
    setRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status, comment: comment.trim() || undefined } : r)
    );
    setSelected(null);
    setComment("");
  }

  function calcDays(from: string, to: string) {
    if (!from || !to) return 0;
    const diff = (new Date(to).getTime() - new Date(from).getTime()) / 86400000;
    return Math.max(0, Math.round(diff) + 1);
  }

  function submitForm() {
    if (!form.employee || !form.from || !form.to || !form.reason) return;
    const newReq: LeaveRequest = {
      id: Date.now(),
      employee: form.employee,
      department: form.department || "General",
      type: form.type,
      from: form.from,
      to: form.to,
      days: calcDays(form.from, form.to),
      reason: form.reason,
      status: "pending",
      appliedOn: new Date().toISOString().split("T")[0],
    };
    setRequests(prev => [newReq, ...prev]);
    setShowForm(false);
    setForm({ employee: "", department: "", type: "Annual", from: "", to: "", reason: "" });
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "#1e293b", color: "#fff", padding: "20px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Leave Management</h1>
          <p style={{ margin: 0, fontSize: 13, color: "#94a3b8", marginTop: 2 }}>Review and manage employee leave requests</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", cursor: "pointer", fontWeight: 600, fontSize: 14 }}
        >
          + New Request
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 16, padding: "24px 32px 0" }}>
        {(["all", "pending", "approved", "rejected"] as const).map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              flex: 1, padding: "16px", borderRadius: 10, border: `2px solid ${filter === s ? (s === "all" ? "#6366f1" : statusColor[s as LeaveStatus] ?? "#6366f1") : "transparent"}`,
              background: "#fff", cursor: "pointer", textAlign: "left",
              boxShadow: filter === s ? "0 2px 8px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700, color: s === "all" ? "#1e293b" : statusColor[s as LeaveStatus] }}>
              {counts[s]}
            </div>
            <div style={{ fontSize: 13, color: "#64748b", textTransform: "capitalize", marginTop: 2 }}>{s}</div>
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ margin: "24px 32px", background: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
              {["Employee", "Department", "Type", "Period", "Days", "Reason", "Status", "Actions"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={8} style={{ padding: 32, textAlign: "center", color: "#94a3b8" }}>No requests found.</td></tr>
            )}
            {filtered.map((r, i) => (
              <tr key={r.id} style={{ borderBottom: "1px solid #f1f5f9", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                <td style={{ padding: "14px 16px", fontWeight: 600, color: "#1e293b" }}>{r.employee}</td>
                <td style={{ padding: "14px 16px", color: "#64748b", fontSize: 14 }}>{r.department}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ background: typeColor[r.type] + "18", color: typeColor[r.type], padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{r.type}</span>
                </td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#475569" }}>{r.from} → {r.to}</td>
                <td style={{ padding: "14px 16px", fontWeight: 600, color: "#1e293b" }}>{r.days}d</td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b", maxWidth: 180 }}>
                  <span title={r.reason} style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.reason}</span>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ background: statusColor[r.status] + "18", color: statusColor[r.status], padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>{r.status}</span>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  {r.status === "pending" ? (
                    <button
                      onClick={() => { setSelected(r); setComment(""); }}
                      style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 6, padding: "6px 14px", cursor: "pointer", fontSize: 13, fontWeight: 500 }}
                    >
                      Review
                    </button>
                  ) : (
                    <span style={{ fontSize: 12, color: "#94a3b8" }}>{r.comment ? "Has comment" : "—"}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review Modal */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }}
          onClick={e => { if (e.target === e.currentTarget) { setSelected(null); setComment(""); } }}>
          <div style={{ background: "#fff", borderRadius: 14, padding: 32, width: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <h2 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 700, color: "#1e293b" }}>Review Leave Request</h2>
            <p style={{ margin: "0 0 20px", fontSize: 13, color: "#94a3b8" }}>Applied on {selected.appliedOn}</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[
                ["Employee", selected.employee],
                ["Department", selected.department],
                ["Leave Type", selected.type],
                ["Duration", `${selected.days} day(s)`],
                ["From", selected.from],
                ["To", selected.to],
              ].map(([label, value]) => (
                <div key={label} style={{ background: "#f8fafc", borderRadius: 8, padding: "10px 14px" }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
                  <div style={{ fontSize: 14, color: "#1e293b", fontWeight: 500, marginTop: 2 }}>{value}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#f8fafc", borderRadius: 8, padding: "10px 14px", marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Reason</div>
              <div style={{ fontSize: 14, color: "#1e293b", marginTop: 2 }}>{selected.reason}</div>
            </div>

            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Comment (optional)</label>
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="Add a comment for the employee..."
              rows={3}
              style={{ width: "100%", borderRadius: 8, border: "1px solid #e2e8f0", padding: "10px 12px", fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", outline: "none" }}
            />

            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button
                onClick={() => act(selected.id, "approved")}
                style={{ flex: 1, background: "#10b981", color: "#fff", border: "none", borderRadius: 8, padding: "12px", cursor: "pointer", fontWeight: 700, fontSize: 15 }}
              >
                Approve
              </button>
              <button
                onClick={() => act(selected.id, "rejected")}
                style={{ flex: 1, background: "#ef4444", color: "#fff", border: "none", borderRadius: 8, padding: "12px", cursor: "pointer", fontWeight: 700, fontSize: 15 }}
              >
                Reject
              </button>
              <button
                onClick={() => { setSelected(null); setComment(""); }}
                style={{ background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 8, padding: "12px 18px", cursor: "pointer", fontWeight: 600, fontSize: 14 }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Request Modal */}
      {showForm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }}
          onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div style={{ background: "#fff", borderRadius: 14, padding: 32, width: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <h2 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 700, color: "#1e293b" }}>New Leave Request</h2>

            {[
              { label: "Employee Name", key: "employee", type: "text", placeholder: "Full name" },
              { label: "Department", key: "department", type: "text", placeholder: "e.g. Engineering" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 4 }}>{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={(form as Record<string, string>)[f.key]}
                  onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                  style={{ width: "100%", borderRadius: 8, border: "1px solid #e2e8f0", padding: "9px 12px", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box", outline: "none" }}
                />
              </div>
            ))}

            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Leave Type</label>
              <select
                value={form.type}
                onChange={e => setForm(prev => ({ ...prev, type: e.target.value as LeaveType }))}
                style={{ width: "100%", borderRadius: 8, border: "1px solid #e2e8f0", padding: "9px 12px", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box", outline: "none", background: "#fff" }}
              >
                {(["Annual", "Sick", "Unpaid", "Maternity/Paternity"] as LeaveType[]).map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
              {[
                { label: "From", key: "from" },
                { label: "To", key: "to" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 4 }}>{f.label}</label>
                  <input
                    type="date"
                    value={(form as Record<string, string>)[f.key]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    style={{ width: "100%", borderRadius: 8, border: "1px solid #e2e8f0", padding: "9px 12px", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box", outline: "none" }}
                  />
                </div>
              ))}
            </div>
            {form.from && form.to && (
              <p style={{ margin: "-8px 0 14px", fontSize: 13, color: "#6366f1", fontWeight: 500 }}>
                Duration: {calcDays(form.from, form.to)} day(s)
              </p>
            )}

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 4 }}>Reason</label>
              <textarea
                value={form.reason}
                onChange={e => setForm(prev => ({ ...prev, reason: e.target.value }))}
                placeholder="Briefly explain the reason..."
                rows={3}
                style={{ width: "100%", borderRadius: 8, border: "1px solid #e2e8f0", padding: "9px 12px", fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", outline: "none" }}
              />
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={submitForm}
                disabled={!form.employee || !form.from || !form.to || !form.reason}
                style={{ flex: 1, background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, padding: "12px", cursor: "pointer", fontWeight: 700, fontSize: 15, opacity: (!form.employee || !form.from || !form.to || !form.reason) ? 0.5 : 1 }}
              >
                Submit Request
              </button>
              <button
                onClick={() => setShowForm(false)}
                style={{ background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 8, padding: "12px 18px", cursor: "pointer", fontWeight: 600, fontSize: 14 }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
