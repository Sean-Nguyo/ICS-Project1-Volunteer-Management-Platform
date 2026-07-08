import { usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

const COLORS = {
    primary: "#2D6A4F",
    accent: "#52B788",
    light: "#D8F3DC",
    lighter: "#F0FAF4",
    surface: "#F8FAF9",
    dark: "#1B4332",
    text: "#1A2421",
    textMuted: "#5A7A6A",
    border: "#B7DFC8",
    white: "#FFFFFF",
    danger: "#C0392B",
};

const allSkills = ["Technical", "Creative", "Administrative", "Physical", "Healthcare", "Education", "Legal", "Financial", "Communication"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const slots = ["Morning", "Afternoon", "Evening"];

// ── SIDEBAR ───────────────────────────────────────────────────────────────────

function Sidebar({ page, setPage }) {
    const { auth } = usePage().props;
    const user = auth.user;

    const navItems = user?.role === 'admin' ? [
        { id: "dashboard",    icon: "⊞",  label: "Overview" },
        { id: "users",        icon: "👥",  label: "User Management" },
        { id: "verification", icon: "✅",  label: "NGO Verification" },
        { id: "audit",        icon: "📋",  label: "Audit Trail" },
        { id: "analytics",    icon: "📊",  label: "Platform Analytics" },
                ] : user?.role === 'ngo' ? [
        { id: "dashboard",    icon: "⊞",  label: "Dashboard" },
        { id: "opportunities",icon: "📌",  label: "My Opportunities" },
        { id: "applications", icon: "📥",  label: "Applications" },
        { id: "impact",       icon: "📊",  label: "Impact Dashboard" },
        { id: "profile",      icon: "🏢",  label: "NGO Profile" },
                ] : [
        { id: "dashboard",    icon: "⊞",  label: "Dashboard" },
        { id: "opportunities",icon: "🌿",  label: "Opportunities" },
        { id: "engagements",  icon: "📋",  label: "Engagements" },
        { id: "profile",      icon: "👤",  label: "My Profile" },
        { id: "passport",     icon: "🎖",  label: "My Passport" },
                ];

    return (
        <aside style={{ width: 230, minHeight: "100vh", background: COLORS.dark, display: "flex", flexDirection: "column", flexShrink: 0, position: "fixed", top: 0, left: 0, bottom: 0 }}>
            <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="22" height="22" viewBox="0 0 40 40">
                        <circle cx="14" cy="20" r="11" fill="none" stroke="#52B788" strokeWidth="4.5" />
                        <circle cx="26" cy="20" r="11" fill="none" stroke="#D8F3DC" strokeWidth="4.5" />
                        </svg>
                    </div>
                    <div>
                        <div style={{ color: COLORS.white, fontWeight: 700, fontSize: "0.95rem" }}>VolunteerLink</div>
                        <div style={{ color: COLORS.accent, fontSize: "0.7rem", letterSpacing: "0.08em" }}>EASTERN AFRICA</div>
                    </div>
                </div>
            </div>
            <div style={{ padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: COLORS.dark }}>
                        {user?.name?.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <div style={{ color: COLORS.white, fontSize: "0.82rem", fontWeight: 600 }}>{user?.name}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.7rem" }}>{user?.role === 'ngo' ? 'NGO Coordinator' : user?.role === 'admin' ? 'Administrator' : 'Volunteer'}</div>
                    </div>
                </div>
            </div>
            <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
                {navItems.map((item) => (
                    <button key={item.id} onClick={() => setPage(item.id)}
                        style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 12px", borderRadius: 8, border: "none", background: page === item.id ? COLORS.accent : "transparent", color: page === item.id ? COLORS.dark : "rgba(255,255,255,0.65)", fontSize: "0.85rem", fontWeight: page === item.id ? 600 : 400, cursor: "pointer", marginBottom: 2, textAlign: "left", fontFamily: "inherit" }}>
                        <span style={{ fontSize: 16 }}>{item.icon}</span>{item.label}
                    </button>
                ))}
            </nav>
            <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <button onClick={() => router.post('/logout')}
                    style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 12px", borderRadius: 8, border: "none", background: "transparent", color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", cursor: "pointer", fontFamily: "inherit" }}>
                    <span>🚪</span> Logout
                </button>
            </div>
        </aside>
    );
}

// ── STAT CARD ─────────────────────────────────────────────────────────────────

function StatCard({ icon, label, value, sub, color }) {
    return (
        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 4px rgba(45,106,79,0.07)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: color || COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{icon}</div>
                <div>
                    <div style={{ fontSize: "1.6rem", fontWeight: 700, color: COLORS.dark, lineHeight: 1.1 }}>{value}</div>
                    <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, fontWeight: 500 }}>{label}</div>
                    {sub && <div style={{ fontSize: "0.75rem", color: COLORS.accent, marginTop: 2 }}>{sub}</div>}
                </div>
            </div>
        </div>
    );
}

// ── NGO OPPORTUNITY FORM ──────────────────────────────────────────────────────
function OpportunityForm({ onClose, onSaved, existing }) {
const [form, setForm] = useState({
    title: existing?.title || "",
    description: existing?.description || "",
    location: existing?.location || "",
    country: existing?.country || "Kenya",
    starts_at: existing?.starts_at?.slice(0, 10) || "",
    ends_at: existing?.ends_at?.slice(0, 10) || "",
    capacity: existing?.capacity || "",
    status: existing?.status || "Draft",
    skills: existing?.skills?.map(s => s.name) || [],
    schedule: existing?.schedule || { days: [], slots: [] },
});
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const toggleDay = (d) => setForm(f => ({
        ...f, schedule: {
            ...f.schedule,
            days: f.schedule.days.includes(d) ? f.schedule.days.filter(x => x !== d) : [...f.schedule.days, d]
        }
    }));

    const toggleSlot = (s) => setForm(f => ({
        ...f, schedule: {
            ...f.schedule,
            slots: f.schedule.slots.includes(s) ? f.schedule.slots.filter(x => x !== s) : [...f.schedule.slots, s]
        }
    }));

    const handleSave = async (status) => {
        if (!form.title || !form.description || !form.location || !form.starts_at || !form.ends_at) {
            setError("Please fill in all required fields.");
            return;
        }
        setSaving(true);
        setError("");

        const payload = { ...form, status };
        const url = existing ? `/opportunities/${existing.id}` : "/opportunities";
        const method = existing ? "PUT" : "POST";

        try {
            const submitOpportunity = async (csrfToken) => fetch(url, {
                method,
                headers: {
                    ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                    "X-CSRF-TOKEN": csrfToken,
                },
                credentials: "same-origin",
                body: JSON.stringify({
                    ...payload,
                    _token: csrfToken,
                }),
            });

            let csrfToken = requestCsrfToken();
            let res = await submitOpportunity(csrfToken);

            if (res.status === 419) {
                csrfToken = await refreshCsrfToken();
                res = await submitOpportunity(csrfToken);
            }

            if (res.ok) {
                onSaved();
            } else {
                const contentType = res.headers.get("content-type") || "";
                if (!contentType.includes("application/json")) {
                    if (res.status === 419) {
                        setError("Session expired. Please refresh and try again.");
                    } else {
                        setError(`Server error (${res.status}). Please try again.`);
                    }
                } else {
                    const data = await res.json().catch(() => ({}));
                    setError(data.error || data.message || "Something went wrong.");
                }
            }
        } catch {
            setError("Network error. Please try again.");
        }
        setSaving(false);
    };

    const inputStyle = { width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" };
    const labelStyle = { display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" };

    return (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
            <div style={{ background: COLORS.white, borderRadius: 16, width: "100%", maxWidth: 640, maxHeight: "90vh", overflowY: "auto", padding: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                    <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.2rem", fontWeight: 700 }}>
                        {existing ? "Edit Opportunity" : "Post New Opportunity"}
                    </h2>
                    <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.textMuted }}>✕</button>
                </div>

                {error && <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 16 }}>{error}</div>}

                <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Title *</label>
                    <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Community Health Outreach" style={inputStyle} />
                </div>

                <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Description *</label>
                    <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the opportunity, requirements, and impact..." rows={4}
                        style={{ ...inputStyle, resize: "vertical" }} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                    <div>
                        <label style={labelStyle}>Location / City *</label>
                        <input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="Nairobi" style={inputStyle} />
                    </div>
                    <div>
                        <label style={labelStyle}>Country *</label>
                        <select value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} style={inputStyle}>
                            {["Kenya", "Uganda", "Tanzania", "Rwanda", "Ethiopia", "Somalia"].map(c => <option key={c}>{c}</option>)}
                        </select>
                    </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                    <div>
                        <label style={labelStyle}>Start Date *</label>
                        <input type="date" value={form.starts_at} onChange={e => setForm(f => ({ ...f, starts_at: e.target.value }))} style={inputStyle} />
                    </div>
                    <div>
                        <label style={labelStyle}>End Date *</label>
                        <input type="date" value={form.ends_at} onChange={e => setForm(f => ({ ...f, ends_at: e.target.value }))} style={inputStyle} />
                    </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Capacity (leave blank for unlimited)</label>
                    <input type="number" value={form.capacity} onChange={e => setForm(f => ({ ...f, capacity: e.target.value }))} placeholder="e.g. 20" style={inputStyle} min={1} />
                </div>
                <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Skills Required</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Technical", "Creative", "Administrative", "Physical", "Healthcare", "Education", "Legal", "Financial", "Communication"].map(s => (
                   <button key={s} onClick={() => {
                   setForm(f => ({
                    ...f,
                    skills: f.skills?.includes(s) ? f.skills.filter(x => x !== s) : [...(f.skills || []), s]
                   }));
                    }}
                style={{
                    padding: "6px 14px", borderRadius: 20,
                    border: `1.5px solid ${form.skills?.includes(s) ? COLORS.primary : COLORS.border}`,
                    background: form.skills?.includes(s) ? COLORS.light : COLORS.white,
                    color: form.skills?.includes(s) ? COLORS.dark : COLORS.textMuted,
                    fontSize: "0.82rem", fontWeight: form.skills?.includes(s) ? 600 : 400,
                    cursor: "pointer", fontFamily: "inherit"
                }}>
                {form.skills?.includes(s) ? "✓ " : ""}{s}
            </button>
        ))}
    </div>
   </div>
                <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Schedule — Days</label>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {days.map(d => (
                            <button key={d} onClick={() => toggleDay(d)}
                                style={{ padding: "6px 12px", borderRadius: 20, border: `1.5px solid ${form.schedule.days.includes(d) ? COLORS.primary : COLORS.border}`, background: form.schedule.days.includes(d) ? COLORS.light : COLORS.white, color: form.schedule.days.includes(d) ? COLORS.dark : COLORS.textMuted, fontSize: "0.82rem", fontWeight: form.schedule.days.includes(d) ? 600 : 400, cursor: "pointer", fontFamily: "inherit" }}>
                                {d}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ marginBottom: 24 }}>
                    <label style={labelStyle}>Schedule — Time Slots</label>
                    <div style={{ display: "flex", gap: 8 }}>
                        {slots.map(s => (
                            <button key={s} onClick={() => toggleSlot(s)}
                                style={{ padding: "6px 16px", borderRadius: 20, border: `1.5px solid ${form.schedule.slots.includes(s) ? COLORS.primary : COLORS.border}`, background: form.schedule.slots.includes(s) ? COLORS.light : COLORS.white, color: form.schedule.slots.includes(s) ? COLORS.dark : COLORS.textMuted, fontSize: "0.82rem", fontWeight: form.schedule.slots.includes(s) ? 600 : 400, cursor: "pointer", fontFamily: "inherit" }}>
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                    <button onClick={onClose} style={{ padding: "9px 20px", background: "transparent", color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
                    <button onClick={() => handleSave("Draft")} disabled={saving}
                        style={{ padding: "9px 20px", background: COLORS.surface, color: COLORS.text, border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        Save as Draft
                    </button>
                    <button onClick={() => handleSave("Published")} disabled={saving}
                        style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        {saving ? "Publishing..." : "Publish"}
                    </button>
                </div>
            </div>
        </div>
    );

}

function getCsrfToken() {
    const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : "";
}

function csrfHeaders(extra = {}) {
    const metaToken = document.querySelector('meta[name="csrf-token"]')?.content;
    const cookieToken = getCsrfToken();

    return {
        "X-CSRF-TOKEN": metaToken || cookieToken,
        "X-XSRF-TOKEN": cookieToken,
        "X-Requested-With": "XMLHttpRequest",
        ...extra,
    };
}

function requestCsrfToken() {
    return document.querySelector('meta[name="csrf-token"]')?.content || getCsrfToken();
}

async function refreshCsrfToken() {
    try {
        const res = await fetch("/csrf-token", {
            headers: { "Accept": "application/json" },
            credentials: "same-origin",
        });

        const data = await res.json().catch(() => ({}));
        return data?.token || requestCsrfToken();
    } catch {
        return requestCsrfToken();
    }
}

// ── NGO OPPORTUNITIES PAGE ────────────────────────────────────────────────────

function NgoOpportunitiesPage() {
    const [opportunities, setOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const fetchOpportunities = async () => {
        setLoading(true);
        try {
            const res = await fetch("/opportunities", {
                headers: { "Accept": "application/json" }
            });
            const data = await res.json();
            setOpportunities(data);
        } catch (e) {
            console.error(e);
        }
        setLoading(false);
    };

    useEffect(() => { fetchOpportunities(); }, []);

    const handleDelete = async (id) => {
        if (!confirm("Delete this opportunity?")) return;

        try {
            const submitDelete = async (csrfToken) => fetch(`/opportunities/${id}`, {
                method: "DELETE",
                headers: {
                    ...csrfHeaders({ "Accept": "application/json" }),
                    "X-CSRF-TOKEN": csrfToken,
                },
                credentials: "same-origin",
            });

            let csrfToken = requestCsrfToken();
            let res = await submitDelete(csrfToken);

            if (res.status === 419) {
                csrfToken = await refreshCsrfToken();
                res = await submitDelete(csrfToken);
            }

            if (!res.ok) {
                throw new Error(`Delete failed (${res.status})`);
            }

            fetchOpportunities();
        } catch (e) {
            console.error(e);
            alert("Could not delete the opportunity. Please refresh and try again.");
        }
    };

    const handleStatusChange = async (id, status) => {
        try {
            const submitStatusChange = async (csrfToken) => fetch(`/opportunities/${id}/status`, {
                method: "PATCH",
                headers: {
                    ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                    "X-CSRF-TOKEN": csrfToken,
                },
                credentials: "same-origin",
                body: JSON.stringify({ status, _token: csrfToken }),
            });

            let csrfToken = requestCsrfToken();
            let res = await submitStatusChange(csrfToken);

            if (res.status === 419) {
                csrfToken = await refreshCsrfToken();
                res = await submitStatusChange(csrfToken);
            }

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.error || data.message || `Status update failed (${res.status})`);
            }

            fetchOpportunities();
        } catch (e) {
            console.error(e);
            alert(e.message || "Could not update opportunity status. Please refresh and try again.");
        }
    };

    const statusColor = { Draft: COLORS.textMuted, Published: COLORS.accent, Cancelled: COLORS.danger, Completed: COLORS.primary };

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            {showForm && (
                <OpportunityForm
                    existing={editing}
                    onClose={() => { setShowForm(false); setEditing(null); }}
                    onSaved={() => { setShowForm(false); setEditing(null); fetchOpportunities(); }}
                />
            )}

            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>My Opportunities</h1>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Manage your volunteer opportunities</p>
                </div>
                <button onClick={() => { setEditing(null); setShowForm(true); }}
                    style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    + Post Opportunity
                </button>
            </div>

            <div style={{ padding: "24px 28px" }}>
                {loading ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                ) : opportunities.length === 0 ? (
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 48, textAlign: "center" }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="22" height="22" viewBox="0 0 40 40">
                        <circle cx="14" cy="20" r="11" fill="none" stroke="#52B788" strokeWidth="4.5" />
                        <circle cx="26" cy="20" r="11" fill="none" stroke="#D8F3DC" strokeWidth="4.5" />
                        </svg></div>
                        <h3 style={{ margin: "0 0 8px", color: COLORS.dark }}>No opportunities yet</h3>
                        <p style={{ color: COLORS.textMuted, marginBottom: 20 }}>Post your first volunteer opportunity to start recruiting.</p>
                        <button onClick={() => setShowForm(true)}
                            style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                            + Post Opportunity
                        </button>
                    </div>
                ) : (
                    <div style={{ display: "grid", gap: 16 }}>
                        {opportunities.map((opp) => (
                            <div key={opp.id} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                                            <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 700, color: COLORS.dark }}>{opp.title}</h3>
                                            <span style={{ background: COLORS.lighter, color: statusColor[opp.status] || COLORS.textMuted, fontSize: "0.72rem", fontWeight: 700, padding: "2px 10px", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>{opp.status}</span>
                                        </div>
                                        <p style={{ margin: "0 0 10px", color: COLORS.textMuted, fontSize: "0.85rem", lineHeight: 1.5 }}>{opp.description?.slice(0, 120)}...</p>
                                        <div style={{ display: "flex", gap: 16, fontSize: "0.78rem", color: COLORS.textMuted }}>
                                            <span>📍 {opp.location}, {opp.country}</span>
                                            <span>🗓 {opp.starts_at?.slice(0, 10)} → {opp.ends_at?.slice(0, 10)}</span>
                                            {opp.capacity && <span>👥 Capacity: {opp.capacity}</span>}
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: 8, marginLeft: 16, flexShrink: 0 }}>
                                        {opp.status === "Draft" && (
                                            <button onClick={() => handleStatusChange(opp.id, "Published")}
                                                style={{ padding: "6px 14px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                Publish
                                            </button>
                                        )}
                                        {opp.status === "Published" && (
                                            <button onClick={() => handleStatusChange(opp.id, "Cancelled")}
                                                style={{ padding: "6px 14px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                Cancel
                                            </button>
                                        )}
                                        <button onClick={() => { setEditing(opp); setShowForm(true); }}
                                            style={{ padding: "6px 14px", background: COLORS.surface, color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.8rem", cursor: "pointer", fontFamily: "inherit" }}>
                                            Edit
                                        </button>
                                        <button onClick={() => handleDelete(opp.id)}
                                            style={{ padding: "6px 14px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.8rem", cursor: "pointer", fontFamily: "inherit" }}>
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// ── NGO DASHBOARD ─────────────────────────────────────────────────────────────
function NgoDashboard({ user, setPage }) {
    const [viewingPassport, setViewingPassport] = useState(null);
    const [passportLoading, setPassportLoading] = useState(false);
    const [statsError, setStatsError] = useState("");
    const [stats, setStats] = useState({
        active_opportunities: 0,
        pending_applications: 0,
        total_volunteers: 0,
        hours_contributed: 0,
        recent_applications: [],
    });
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        setLoading(true);
        setStatsError("");

        try {
            const res = await fetch("/ngo/dashboard-stats", { headers: { "Accept": "application/json" } });
            if (!res.ok) {
                throw new Error("Failed to load dashboard stats");
            }

            const data = await res.json();
            setStats(data);
        } catch {
            setStatsError("Could not load dashboard stats. Please refresh and try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const updateStatus = async (id, status) => {
        const submitStatus = async (csrfToken) => fetch(`/engagements/${id}/status`, {
            method: "PATCH",
            headers: {
                ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                "X-CSRF-TOKEN": csrfToken,
            },
            credentials: "same-origin",
            body: JSON.stringify({ status, _token: csrfToken }),
        });

        let csrfToken = requestCsrfToken();
        let res = await submitStatus(csrfToken);

        if (res.status === 419) {
            csrfToken = await refreshCsrfToken();
            res = await submitStatus(csrfToken);
        }

        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            setStatsError(data.error || data.message || "Could not update application status. Please try again.");
            return;
        }

        setStats(s => ({
            ...s,
            pending_applications: s.pending_applications - 1,
            recent_applications: s.recent_applications.filter(a => a.id !== id),
        }));
    };

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Hello, {user?.name?.split(" ")[0]}</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Manage your volunteer programme</p>
            </div>
            <div style={{ padding: "24px 28px" }}>
                {statsError && (
                    <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 16 }}>
                        {statsError}
                    </div>
                )}

                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 24 }}>
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 4px rgba(45,106,79,0.07)" }}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🌿</div>
                            <div>
                                <div style={{ fontSize: "1.6rem", fontWeight: 700, color: COLORS.dark, lineHeight: 1.1 }}>{loading ? "—" : stats.active_opportunities}</div>
                                <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, fontWeight: 500 }}>Active opportunities</div>
                            </div>
                        </div>
                    </div>

                    <div onClick={() => setPage("applications")}
                        style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 4px rgba(45,106,79,0.07)", cursor: "pointer" }}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#FFF3CD", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📥</div>
                            <div>
                                <div style={{ fontSize: "1.6rem", fontWeight: 700, color: COLORS.dark, lineHeight: 1.1 }}>{loading ? "—" : stats.pending_applications}</div>
                                <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, fontWeight: 500 }}>Pending applications</div>
                                <div style={{ fontSize: "0.72rem", color: COLORS.accent, marginTop: 2 }}>Click to review →</div>
                            </div>
                        </div>
                    </div>

                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 4px rgba(45,106,79,0.07)" }}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#D6F5E4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>👥</div>
                            <div>
                                <div style={{ fontSize: "1.6rem", fontWeight: 700, color: COLORS.dark, lineHeight: 1.1 }}>{loading ? "—" : stats.total_volunteers}</div>
                                <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, fontWeight: 500 }}>Volunteers engaged</div>
                            </div>
                        </div>
                    </div>

                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 4px rgba(45,106,79,0.07)" }}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#EBF5EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>⏱</div>
                            <div>
                                <div style={{ fontSize: "1.6rem", fontWeight: 700, color: COLORS.dark, lineHeight: 1.1 }}>{loading ? "—" : stats.hours_contributed}</div>
                                <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, fontWeight: 500 }}>Hours contributed</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Applications */}
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <h3 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Recent Applications</h3>
                        <button onClick={() => setPage("applications")}
                            style={{ background: "none", border: "none", color: COLORS.primary, fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                            View all →
                        </button>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: "center", padding: 24, color: COLORS.textMuted }}>Loading...</div>
                    ) : stats.recent_applications.length === 0 ? (
                        <div style={{ textAlign: "center", padding: 24, color: COLORS.textMuted }}>
                            <p>No pending applications yet. Publish an opportunity to start receiving applications.</p>
                        </div>
                    ) : (
                        stats.recent_applications.map(app => (
                            <div key={app.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: COLORS.primary, flexShrink: 0 }}>
                                        {app.volunteer?.user?.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: "0.88rem", color: COLORS.text }}>{app.volunteer?.user?.name}</div>
                                        <div style={{ color: COLORS.textMuted, fontSize: "0.76rem" }}>{app.opportunity?.title} · {app.applied_at?.slice(0, 10)}</div>
                                    </div>
                                </div>
                                <div style={{ display: "flex", gap: 8 }}>
                                    <button onClick={() => updateStatus(app.id, "rejected")}
                                        style={{ padding: "5px 12px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 7, fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                        Reject
                                    </button>
                                    <button onClick={() => updateStatus(app.id, "accepted")}
                                        style={{ padding: "5px 12px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 7, fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                        Accept
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

// ── VOLUNTEER DASHBOARD ───────────────────────────────────────────────────────
function VolunteerDashboard({ user }) {
    const [stats, setStats] = useState({
        hours_logged: 0,
        engagements: 0,
        ngos_served: 0,
        avg_rating: null,
        recent_engagements: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/volunteer/dashboard-stats", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => { setStats(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Hello, {user?.name?.split(" ")[0]}</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Here's what's happening with your volunteer work</p>
            </div>
            <div style={{ padding: "24px 28px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 28 }}>
                    {[
                        { icon: "⏱", label: "Hours logged", value: loading ? "—" : stats.hours_logged, color: COLORS.light },
                        { icon: "📋", label: "Engagements", value: loading ? "—" : stats.engagements, color: "#D6F5E4" },
                        { icon: "🏢", label: "NGOs served", value: loading ? "—" : stats.ngos_served, color: "#EBF5EB" },
                        { icon: "⭐", label: "Avg rating", value: loading ? "—" : stats.avg_rating ? `${stats.avg_rating}★` : "—", color: COLORS.light },
                    ].map(s => (
                        <div key={s.label} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 4px rgba(45,106,79,0.07)" }}>
                            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                                <div style={{ width: 44, height: 44, borderRadius: 12, background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{s.icon}</div>
                                <div>
                                    <div style={{ fontSize: "1.6rem", fontWeight: 700, color: COLORS.dark, lineHeight: 1.1 }}>{s.value}</div>
                                    <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, fontWeight: 500 }}>{s.label}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Recent engagements</h3>
                        {loading ? (
                            <div style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>Loading...</div>
                        ) : stats.recent_engagements.length === 0 ? (
                            <div style={{ color: COLORS.textMuted, fontSize: "0.85rem", padding: "20px 0", textAlign: "center" }}>
                                No engagements yet. Browse opportunities to get started!
                            </div>
                        ) : (
                            stats.recent_engagements.map(e => (
                                <div key={e.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                                    <div>
                                        <div style={{ fontWeight: 600, color: COLORS.text, fontSize: "0.88rem" }}>{e.opportunity?.title}</div>
                                        <div style={{ color: COLORS.textMuted, fontSize: "0.78rem" }}>{e.opportunity?.ngo?.org_name} · {e.hours_logged || 0}h logged</div>
                                    </div>
                                    <span style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.72rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>{e.status}</span>
                                </div>
                            ))
                        )}
                    </div>



            </div>
        </div>
    );
}

//ADMIN DASHBOARD
function AdminDashboard({ user, setPage }) {
    const [stats, setStats] = useState({
        flagged_accounts:      0,
        pending_reviews:       0,
        organizations_verified:0,
        hours_logged:          0,
        recent_applications:   [],
    });
    const [loading, setLoading] = useState(true);

    const fetchStats = () => {
        fetch("/admin/dashboard-stats", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => { setStats(data); setLoading(false); })
            .catch(() => setLoading(false));
    };

    useEffect(() => {
        fetchStats();

        // Auto-refresh every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Hello, {user?.name?.split(" ")[0]}</h1>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Find all your administrative tools with ease</p>
                </div>
                <button onClick={fetchStats}
                    style={{ padding: "7px 16px", background: COLORS.surface, color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    ↻ Refresh
                </button>
            </div>

            <div style={{ padding: "24px 28px" }}>

                {/* ── Summary stat cards ──────────────────────────────── */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 24 }}>
                    {[
                        { icon: "🚩", label: "Flagged User Accounts",   value: loading ? "—" : stats.flagged_accounts,       color: "#FADBD8",  clickPage: "users"        },
                        { icon: "📥", label: "Pending NGO Reviews",     value: loading ? "—" : stats.pending_reviews,         color: "#FFF3CD",  clickPage: "verification" },
                        { icon: "✅", label: "Organisations Verified",  value: loading ? "—" : stats.organizations_verified,  color: "#D6F5E4",  clickPage: "verification" },
                        { icon: "⏱", label: "Hours Logged", value: loading ? "—" : stats.hours_logged,            color: "#EBF5EB",  /*clickPage: "analytics"*/   },
                    ].map(s => (
                        <div key={s.label}
                            onClick={() => s.clickPage && setPage(s.clickPage)}
                            style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 4px rgba(45,106,79,0.07)", cursor: s.clickPage ? "pointer" : "default" }}>
                            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                                <div style={{ width: 44, height: 44, borderRadius: 12, background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{s.icon}</div>
                                <div>
                                    <div style={{ fontSize: "1.6rem", fontWeight: 700, color: COLORS.dark, lineHeight: 1.1 }}>{s.value}</div>
                                    <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, fontWeight: 500 }}>{s.label}</div>
                                    {s.clickPage && <div style={{ fontSize: "0.7rem", color: COLORS.accent, marginTop: 2 }}>Click to manage →</div>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Two-column lower section ─────────────────────────── */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

                    {/* Recent platform applications */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                            <h3 style={{ margin: 0, fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Recent Applications</h3>
                            <span style={{ fontSize: "0.72rem", color: COLORS.textMuted }}>Last 5 across platform</span>
                        </div>
                        {loading ? (
                            <div style={{ textAlign: "center", padding: 24, color: COLORS.textMuted }}>Loading...</div>
                        ) : !stats.recent_applications?.length ? (
                            <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", textAlign: "center", padding: "16px 0", margin: 0 }}>
                                No pending applications on the platform yet.
                            </p>
                        ) : (
                            stats.recent_applications.map(app => (
                                <div key={app.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                        <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: COLORS.primary, flexShrink: 0 }}>
                                            {app.volunteer?.user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: "0.85rem", color: COLORS.text }}>{app.volunteer?.user?.name}</div>
                                            <div style={{ color: COLORS.textMuted, fontSize: "0.73rem" }}>
                                                {app.opportunity?.title} · {app.applied_at?.slice(0, 10)}
                                            </div>
                                        </div>
                                    </div>
                                    <span style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.7rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>
                                        {app.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Quick access to admin tools */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <h3 style={{ margin: "0 0 16px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Quick Access</h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {[
                                { id: "users",        icon: "👥", label: "User Account Management", desc: "Suspend, delete, or add administrators" },
                                { id: "verification", icon: "✅", label: "NGO Verification",         desc: `${loading ? "…" : stats.pending_reviews} pending review${stats.pending_reviews !== 1 ? "s" : ""}` },
                                { id: "audit",        icon: "📋", label: "Audit Trail",              desc: "View all administrative actions logged" },
                                { id: "analytics",    icon: "📊", label: "Platform Analytics",       desc: "Hours, registrations, health indicators" },
                            ].map(item => (
                                <button key={item.id} onClick={() => setPage(item.id)}
                                    style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 14px", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
                                    <div style={{ width: 34, height: 34, borderRadius: 8, background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{item.icon}</div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: "0.84rem", color: COLORS.dark }}>{item.label}</div>
                                        <div style={{ fontSize: "0.74rem", color: COLORS.textMuted, marginTop: 1 }}>{item.desc}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── VOLUNTEER OPPORTUNITIES PAGE ──────────────────────────────────────────────
function VolunteerOpportunitiesPage() {
    const [opportunities, setOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState(null);
    const [applied, setApplied] = useState([]);
    const [engagementStatusByOpportunity, setEngagementStatusByOpportunity] = useState({});
    const [fullOpportunities, setFullOpportunities] = useState([]);
    const [applyingIds, setApplyingIds] = useState([]);

    const applyToOpportunity = async (opportunityId, e) => {
        if (e) e.stopPropagation();
        if (applied.includes(opportunityId) || applyingIds.includes(opportunityId)) {
            return;
        }

        setApplyingIds(ids => [...ids, opportunityId]);

        try {
            const submitApply = async (csrfToken) => fetch("/engagements", {
                method: "POST",
                headers: {
                    ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                    "X-CSRF-TOKEN": csrfToken,
                },
                credentials: "same-origin",
                body: JSON.stringify({ opportunity_id: opportunityId, _token: csrfToken }),
            });

            let csrfToken = requestCsrfToken();
            let res = await submitApply(csrfToken);

            if (res.status === 419) {
                csrfToken = await refreshCsrfToken();
                res = await submitApply(csrfToken);
            }

            if (res.ok) {
                setApplied(a => [...new Set([...a, opportunityId])]);
                setEngagementStatusByOpportunity((prev) => ({ ...prev, [opportunityId]: "applied" }));
                return;
            }

            const data = await res.json().catch(() => ({}));
            if (data.error === "This opportunity is full.") {
                setFullOpportunities(f => [...new Set([...f, opportunityId])]);
            }
            alert(data.error || data.message || "Could not apply.");
        } catch {
            alert("Network error. Could not apply.");
        } finally {
            setApplyingIds(ids => ids.filter(id => id !== opportunityId));
        }
    };

    useEffect(() => {
        Promise.all([
            fetch("/opportunities", { headers: { "Accept": "application/json" } }),
            fetch("/engagements/my", { headers: { "Accept": "application/json" } }),
        ])
            .then(async ([oppRes, engagementsRes]) => {
                const opportunitiesData = await oppRes.json().catch(() => []);
                const engagementsData = await engagementsRes.json().catch(() => []);

                setOpportunities(opportunitiesData);

                // Consider any non-rejected/non-withdrawn engagement as already applied.
                const appliedIds = engagementsData
                    .filter(e => !["withdrawn", "rejected"].includes(e?.status))
                    .map(e => e?.opportunity_id)
                    .filter(Boolean);

                const statusByOpportunity = {};
                engagementsData.forEach((engagement) => {
                    const opportunityId = engagement?.opportunity_id;
                    if (!opportunityId || statusByOpportunity[opportunityId]) {
                        return;
                    }

                    statusByOpportunity[opportunityId] = engagement?.status;
                });

                setApplied([...new Set(appliedIds)]);
                setEngagementStatusByOpportunity(statusByOpportunity);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const filtered = opportunities.filter((o) =>
        o.title?.toLowerCase().includes(search.toLowerCase()) ||
        o.ngo?.org_name?.toLowerCase().includes(search.toLowerCase()) ||
        o.location?.toLowerCase().includes(search.toLowerCase())
    );

    const isFull = (opp) => opp.is_full || fullOpportunities.includes(opp.id);
    const isApplied = (opp) => applied.includes(opp.id);
    const isCompleted = (opp) => engagementStatusByOpportunity[opp.id] === "completed";

    if (selected) {
        return (
            <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
                <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                    <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: COLORS.primary, cursor: "pointer", fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 600 }}>← Back to Opportunities</button>
                </div>
                <div style={{ padding: "24px 28px", maxWidth: 800 }}>
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 28 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                            <div>
                                <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.3rem" }}>{selected.title}</h2>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
                                    <span style={{ color: COLORS.textMuted, fontSize: "0.88rem" }}>{selected.ngo?.org_name}</span>
                                    {selected.ngo?.verified_at && (
                                        <span style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.72rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>✓ Verified</span>
                                    )}
                                    {selected.match_score !== null && selected.match_score !== undefined && (
    <span style={{ fontSize: "0.76rem", color: COLORS.primary, fontWeight: 700, background: COLORS.lighter, padding: "3px 10px", borderRadius: 20 }}>
        {selected.match_score}% skill match
    </span>
)}
                                    {selected.ngo_avg_rating ? (
                                        <span style={{ fontSize: "0.76rem", color: "#856404", fontWeight: 600, background: "#FFF3CD", padding: "2px 8px", borderRadius: 20 }}>
                                            ★ {selected.ngo_avg_rating} ({selected.ngo_review_count} review{selected.ngo_review_count !== 1 ? "s" : ""})
                                        </span>
                                    ) : (
                                        <span style={{ fontSize: "0.76rem", color: COLORS.text, background: COLORS.surface, padding: "2px 8px", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>No reviews yet</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <p style={{ color: COLORS.text, lineHeight: 1.7, fontSize: "0.9rem", marginBottom: 20 }}>{selected.description}</p>

                        {selected.ngo && (
                            <div style={{ background: COLORS.lighter, borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", gap: 16, flexWrap: "wrap" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: 10, background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🏢</div>
                                    <div>
                                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                            <span style={{ fontWeight: 700, fontSize: "0.88rem", color: COLORS.dark }}>{selected.ngo.org_name}</span>
                                           {selected.ngo.description && (
                                                <span style={{ fontSize: "0.82rem", color: COLORS.textMuted }}>· {selected.ngo.description.slice(0, 60)}{selected.ngo.description.length > 60 ? "..." : ""}</span>
                                           )}
                                        </div>
                                        <div style={{ fontSize: "0.76rem", color: COLORS.textMuted }}>{selected.ngo.sector || "NGO"} · {selected.ngo.location || selected.ngo.country}</div>
                                    </div>
                                </div>
                                <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: "0.78rem", color: COLORS.textMuted }}>
                                    {selected.ngo_volunteers_count > 0 && <span>👥 {selected.ngo_volunteers_count} volunteers engaged</span>}
                                    {selected.ngo.website && <a href={selected.ngo.website} target="_blank" rel="noreferrer" style={{ color: COLORS.primary, fontWeight: 600, textDecoration: "none" }}>Visit website →</a>}
                                </div>
                            </div>
                        )}

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                            {[
                                { label: "📍 Location", value: `${selected.location}, ${selected.country}` },
                                { label: "🗓 Start Date", value: selected.starts_at?.slice(0, 10) },
                                { label: "🗓 End Date", value: selected.ends_at?.slice(0, 10) },
                                { label: "👥 Spots Remaining", value: isFull(selected) ? "⛔ Full" : selected.spots_remaining !== null ? `${selected.spots_remaining} spots left` : "Unlimited" },
                            ].map((d) => (
                                <div key={d.label} style={{ background: COLORS.surface, borderRadius: 8, padding: "12px 14px" }}>
                                    <div style={{ fontSize: "0.75rem", color: COLORS.textMuted, fontWeight: 600 }}>{d.label}</div>
                                    <div style={{ fontSize: "0.9rem", color: COLORS.text, fontWeight: 500, marginTop: 3 }}>{d.value}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                            <button onClick={() => setSelected(null)}
                                style={{ padding: "9px 20px", background: "transparent", color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                Back
                            </button>
                            <button
                                disabled={isApplied(selected) || isFull(selected)}
                                onClick={() => applyToOpportunity(selected.id)}
                                style={{
                                    padding: "9px 20px",
                                    background: isApplied(selected) || isFull(selected) ? COLORS.light : COLORS.primary,
                                    color: isApplied(selected) || isFull(selected) ? COLORS.dark : COLORS.white,
                                    border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600,
                                    cursor: isApplied(selected) || isFull(selected) ? "default" : "pointer",
                                    fontFamily: "inherit"
                                }}>
                                {isCompleted(selected) ? "✓ Completed" : isApplied(selected) ? "✓ Applied" : isFull(selected) ? "⛔ Full" : "Apply Now"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Opportunities</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Browse available volunteer opportunities</p>
            </div>
            <div style={{ padding: "24px 28px" }}>
                <div style={{ position: "relative", marginBottom: 20 }}>
                    <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted }}>🔍</span>
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title, NGO, or location..."
                        style={{ width: "100%", padding: "10px 14px 10px 36px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.white, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading opportunities...</div>
                ) : filtered.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>
                        <div style={{ fontSize: 40, marginBottom: 12 }}>🌿</div>
                        <p>No opportunities found. Check back soon!</p>
                    </div>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                        {filtered.map((opp) => (
                            <div key={opp.id} onClick={() => setSelected(opp)}
                                style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20, cursor: "pointer", boxShadow: "0 1px 4px rgba(45,106,79,0.07)" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                                    <div style={{ width: 38, height: 38, borderRadius: 10, background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🌿</div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: "0.9rem", color: COLORS.text }}>{opp.title}</div>
                                        <div style={{ color: COLORS.textMuted, fontSize: "0.76rem" }}>{opp.ngo?.org_name}</div>
                                    </div>
                                </div>
                                <p style={{ fontSize: "0.81rem", color: COLORS.textMuted, margin: "0 0 10px", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{opp.description}</p>
                                <div style={{ fontSize: "0.76rem", color: COLORS.textMuted, marginBottom: 8 }}>📍 {opp.location}, {opp.country}</div>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                                   {opp.ngo_avg_rating ? (
                                       <span style={{ fontSize: "0.76rem", color: "#856404", fontWeight: 600, background: "#FFF3CD", padding: "2px 8px", borderRadius: 20 }}>
                                            ★ {opp.ngo_avg_rating} ({opp.ngo_review_count} review{opp.ngo_review_count !== 1 ? "s" : ""})
                                       </span>
                                  ) : (
                                       <span style={{ fontSize: "0.76rem", color: COLORS.text, background: COLORS.surface, padding: "2px 8px", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>No reviews yet</span>
                                   )}
                                    {opp.ngo_volunteers_count > 0 && (
                                        <span style={{ fontSize: "0.76rem", color: COLORS.textMuted }}>· {opp.ngo_volunteers_count} volunteer{opp.ngo_volunteers_count !== 1 ? "s" : ""} engaged</span>
                                   )}
                                </div>
                                {opp.match_score !== null && opp.match_score !== undefined && (
    <div style={{ marginBottom: 8 }}>
        <span style={{ fontSize: "0.76rem", color: COLORS.primary, fontWeight: 600, background: COLORS.lighter, padding: "2px 8px", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>
            {opp.match_score}% skill match
        </span>
    </div>
)}
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <span style={{ fontSize: "0.76rem", color: isFull(opp) ? COLORS.danger : COLORS.textMuted }}>
                                        {isFull(opp) ? "⛔ Full" : opp.spots_remaining !== null ? `${opp.spots_remaining} spots left` : "Unlimited"}
                                    </span>
                                    <button
                                        onClick={(e) => applyToOpportunity(opp.id, e)}
                                        disabled={isApplied(opp) || isFull(opp)}
                                        style={{
                                            padding: "6px 14px",
                                            background: isApplied(opp) || isFull(opp) ? COLORS.light : COLORS.primary,
                                            color: isApplied(opp) || isFull(opp) ? COLORS.dark : COLORS.white,
                                            border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600,
                                            cursor: isApplied(opp) || isFull(opp) ? "default" : "pointer",
                                            fontFamily: "inherit",
                                            opacity: isFull(opp) ? 0.7 : 1
                                        }}>
                                        {isCompleted(opp) ? "✓ Completed" : isApplied(opp) ? "✓ Applied" : isFull(opp) ? "⛔ Full" : "Apply"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
// ── PROFILE PAGE ──────────────────────────────────────────────────────────────
function NgoProfilePage({ user }) {
    const [profile, setProfile] = useState(null);
    const [form, setForm] = useState({
        org_name: "", description: "", sector: "",
        location: "", country: "Kenya", website: "", contact_email: "",
    });
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("/ngo/profile", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => {
                if (data) {
                    setProfile(data);
                    setForm({
                        org_name: data.org_name || "",
                        description: data.description || "",
                        sector: data.sector || "",
                        location: data.location || "",
                        country: data.country || "Kenya",
                        website: data.website || "",
                        contact_email: data.contact_email || "",
                    });
                }
            });
    }, []);

    const handleSave = async () => {
        setError("");
        try {
            const res = await fetch("/ngo/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]')?.content,
                },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 2500);
            } else {
                const data = await res.json();
                setError(data.message || "Failed to save.");
            }
        } catch (e) {
            setError("Network error.");
        }
    };

    const inputStyle = { width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" };
    const labelStyle = { display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" };
    const sectors = ["Health", "Education", "Environment", "Human Rights", "Community Development", "Food Security", "Women Empowerment", "Youth Development", "Other"];

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>NGO Profile</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Update your organisation's information</p>
            </div>
            <div style={{ padding: "24px 28px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 20 }}>
                    {/* Left card */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, textAlign: "center" }}>
                        <div style={{ width: 80, height: 80, borderRadius: 16, background: COLORS.light, margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, border: `3px solid ${COLORS.accent}` }}>🏢</div>
                        <div style={{ fontWeight: 700, color: COLORS.dark, fontSize: "1rem" }}>{form.org_name || user?.name}</div>
                        <div style={{ color: COLORS.textMuted, fontSize: "0.8rem", marginTop: 4 }}>{form.sector || "NGO"}</div>
                        <div style={{ color: COLORS.textMuted, fontSize: "0.78rem", marginTop: 2 }}>{form.location ? `${form.location}, ` : ""}{form.country}</div>
                        <div style={{ marginTop: 14 }}>
                            {profile?.verified_at ? (
                                <span style={{ background: COLORS.light, color: COLORS.primary, fontSize: "0.78rem", fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>✓ Verified NGO</span>
                            ) : (
                                <span style={{ background: "#FFF3CD", color: "#856404", fontSize: "0.78rem", fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>⏳ Pending Verification</span>
                            )}
                        </div>
                    </div>

                    {/* Right form */}
                    <div>
                        {error && <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 16 }}>{error}</div>}

                        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                            <h3 style={{ margin: "0 0 16px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Organisation Details</h3>
                            <div style={{ marginBottom: 14 }}>
                                <label style={labelStyle}>Organisation Name *</label>
                                <input value={form.org_name} onChange={e => setForm(f => ({ ...f, org_name: e.target.value }))} placeholder="e.g. Red Cross Kenya" style={inputStyle} />
                            </div>
                            <div style={{ marginBottom: 14 }}>
                                <label style={labelStyle}>Description</label>
                                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe your organisation's mission and work..." rows={4}
                                    style={{ ...inputStyle, resize: "vertical" }} />
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                                <div>
                                    <label style={labelStyle}>Sector</label>
                                    <select value={form.sector} onChange={e => setForm(f => ({ ...f, sector: e.target.value }))} style={inputStyle}>
                                        <option value="">Select sector...</option>
                                        {sectors.map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label style={labelStyle}>Country</label>
                                    <select value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} style={inputStyle}>
                                        {["Kenya", "Uganda", "Tanzania", "Rwanda", "Ethiopia", "Somalia"].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div style={{ marginBottom: 14 }}>
                                <label style={labelStyle}>City / Location</label>
                                <input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="Nairobi" style={inputStyle} />
                            </div>
                        </div>

                        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 20 }}>
                            <h3 style={{ margin: "0 0 16px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Contact Information</h3>
                            <div style={{ marginBottom: 14 }}>
                                <label style={labelStyle}>Website</label>
                                <input value={form.website} onChange={e => setForm(f => ({ ...f, website: e.target.value }))} placeholder="https://yourorg.org" style={inputStyle} />
                            </div>
                            <div style={{ marginBottom: 14 }}>
                                <label style={labelStyle}>Contact Email</label>
                                <input type="email" value={form.contact_email} onChange={e => setForm(f => ({ ...f, contact_email: e.target.value }))} placeholder="contact@yourorg.org" style={inputStyle} />
                            </div>
                        </div>

                        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                            {saved && <span style={{ color: COLORS.accent, alignSelf: "center", fontSize: "0.85rem", fontWeight: 600 }}>✓ Saved!</span>}
                            <button onClick={handleSave}
                                style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                Save Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
function ProfilePage({ user }) {
    const [form, setForm] = useState({ bio: "", location: "", country: "Kenya", skills: [], availability: {} });
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/volunteer/profile", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => {
                if (data) {
                    setForm({
                        bio: data.bio || "",
                        location: data.location || "",
                        country: data.country || "Kenya",
                        skills: data.skills?.map(s => s.name) || [],
                        availability: data.availability || {},
                    });
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const toggleSkill = (s) => setForm((f) => ({
        ...f,
        skills: f.skills.includes(s) ? f.skills.filter((x) => x !== s) : [...f.skills, s]
    }));

    const toggleAvail = (day, slot) => {
        setForm((f) => {
            const curr = f.availability[day] || [];
            const updated = curr.includes(slot) ? curr.filter((s) => s !== slot) : [...curr, slot];
            return { ...f, availability: { ...f.availability, [day]: updated } };
        });
    };

    if (loading) return (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.surface }}>
            <div style={{ color: COLORS.textMuted }}>Loading profile...</div>
        </div>
    );

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>My Profile</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Keep your profile updated to get better matches</p>
            </div>
            <div style={{ padding: "24px 28px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 20 }}>
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, textAlign: "center" }}>
                        <div style={{ width: 80, height: 80, borderRadius: "50%", background: COLORS.light, margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, border: `3px solid ${COLORS.accent}` }}>👤</div>
                        <div style={{ fontWeight: 700, color: COLORS.dark }}>{user?.name}</div>
                        <div style={{ color: COLORS.textMuted, fontSize: "0.8rem", marginBottom: 14 }}>{form.location ? `${form.location}, ` : ""}{form.country}</div>
                        <div style={{ textAlign: "left", marginTop: 12 }}>
                            <div style={{ fontSize: "0.75rem", color: COLORS.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>Skills</div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                                {form.skills.length === 0 ? <span style={{ color: COLORS.textMuted, fontSize: "0.78rem" }}>None selected</span> :
                                    form.skills.map((s) => <span key={s} style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.7rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>{s}</span>)}
                            </div>
                        </div>
                    </div>
                    <div>
                        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                            <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>About Me</h3>
                            <div style={{ marginBottom: 14 }}>
                                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Bio</label>
                                <textarea value={form.bio} onChange={(e) => setForm(f => ({ ...f, bio: e.target.value }))} placeholder="Tell NGOs about yourself..." rows={3}
                                    style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box", resize: "vertical" }} />
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Country</label>
                                    <select value={form.country} onChange={(e) => setForm(f => ({ ...f, country: e.target.value }))}
                                        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}>
                                        {["Kenya", "Uganda", "Tanzania", "Rwanda", "Ethiopia", "Somalia"].map((c) => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>City</label>
                                    <input value={form.location} onChange={(e) => setForm(f => ({ ...f, location: e.target.value }))} placeholder="Nairobi"
                                        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
                                </div>
                            </div>
                        </div>
                        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                            <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Skills</h3>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                {allSkills.map((s) => (
                                    <button key={s} onClick={() => toggleSkill(s)}
                                        style={{ padding: "6px 14px", borderRadius: 20, border: `1.5px solid ${form.skills.includes(s) ? COLORS.primary : COLORS.border}`, background: form.skills.includes(s) ? COLORS.light : COLORS.white, color: form.skills.includes(s) ? COLORS.dark : COLORS.textMuted, fontSize: "0.82rem", fontWeight: form.skills.includes(s) ? 600 : 400, cursor: "pointer", fontFamily: "inherit" }}>
                                        {form.skills.includes(s) ? "✓ " : ""}{s}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 20 }}>
                            <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Weekly Availability</h3>
                            <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "0.82rem" }}>
                                <thead>
                                    <tr>
                                        <th style={{ padding: "8px 10px", color: COLORS.textMuted, fontWeight: 600, textAlign: "left" }}>Day</th>
                                        {slots.map((s) => <th key={s} style={{ padding: "8px 10px", color: COLORS.textMuted, fontWeight: 600 }}>{s}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {days.map((d) => (
                                        <tr key={d}>
                                            <td style={{ padding: "6px 10px", fontWeight: 600, color: COLORS.text }}>{d}</td>
                                            {slots.map((s) => {
                                                const active = (form.availability[d] || []).includes(s);
                                                return (
                                                    <td key={s} style={{ padding: "6px 10px", textAlign: "center" }}>
                                                        <button onClick={() => toggleAvail(d, s)}
                                                            style={{ width: 28, height: 28, borderRadius: 6, border: `1.5px solid ${active ? COLORS.primary : COLORS.border}`, background: active ? COLORS.primary : COLORS.surface, cursor: "pointer", fontSize: 14, color: active ? COLORS.white : "transparent" }}>✓</button>
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                            {saved && <span style={{ color: COLORS.accent, alignSelf: "center", fontSize: "0.85rem", fontWeight: 600 }}>✓ Saved!</span>}
                            <button
    onClick={async () => {
        setError("");
        const res = await fetch("/volunteer/profile", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]')?.content,
            },
            body: JSON.stringify({
                bio: form.bio,
                location: form.location,
                country: form.country,
                availability: form.availability,
                skills: form.skills,

            }),
        });
        if (res.ok) {
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
        } else {
            setError("Failed to save profile.");
        }
    }}
    style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
    Save Profile
</button>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── ENGAGEMENTS PAGE ──────────────────────────────────────────────────────────
function LogHoursModal({ engagement, onClose, onSaved }) {
    const [hours, setHours] = useState("");
    const [note, setNote] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async () => {
        if (!hours || hours < 1) {
            setError("Please enter valid hours.");
            return;
        }
        setSaving(true);

        const submitHours = async (csrfToken) => fetch(`/engagements/${engagement.id}/log-hours`, {
            method: "POST",
            headers: {
                ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                "X-CSRF-TOKEN": csrfToken,
            },
            credentials: "same-origin",
            body: JSON.stringify({ hours: parseInt(hours, 10), note, _token: csrfToken }),
        });

        let csrfToken = requestCsrfToken();
        let res = await submitHours(csrfToken);

        if (res.status === 419) {
            csrfToken = await refreshCsrfToken();
            res = await submitHours(csrfToken);
        }

        setSaving(false);
        if (res.ok) {
            onSaved();
        } else {
            const contentType = res.headers.get("content-type") || "";
            const data = contentType.includes("application/json")
                ? await res.json().catch(() => ({}))
                : {};
            setError(data.error || data.message || "Failed to log hours.");
        }
    };

    return (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
            <div style={{ background: COLORS.white, borderRadius: 16, width: "100%", maxWidth: 420, padding: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                    <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.1rem", fontWeight: 700 }}>Log Hours</h2>
                    <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.textMuted }}>✕</button>
                </div>

                <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", marginBottom: 20 }}>
                    Logging hours for <strong style={{ color: COLORS.text }}>{engagement.opportunity?.title}</strong>. Your coordinator will approve them.
                </p>

                {error && (
                    <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 14 }}>{error}</div>
                )}

                <div style={{ marginBottom: 16 }}>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Hours *</label>
                    <input
                        type="number"
                        value={hours}
                        onChange={e => setHours(e.target.value)}
                        placeholder="e.g. 4"
                        min={1} max={24}
                        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                    />
                </div>

                <div style={{ marginBottom: 24 }}>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Note (optional)</label>
                    <textarea
                        value={note}
                        onChange={e => setNote(e.target.value)}
                        placeholder="What did you work on today?"
                        rows={3}
                        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box", resize: "vertical" }}
                    />
                </div>

                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                    <button onClick={onClose}
                        style={{ padding: "9px 20px", background: "transparent", color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        Cancel
                    </button>
                    <button onClick={handleSubmit} disabled={saving}
                        style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", opacity: saving ? 0.7 : 1 }}>
                        {saving ? "Submitting..." : "Submit Hours"}
                    </button>
                </div>
            </div>
        </div>
    );
}

function EngagementsPage() {
    const [loggingHours, setLoggingHours] = useState(null);
    const [engagements, setEngagements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [feedbackEngagement, setFeedbackEngagement] = useState(null);

    const fetchEngagements = () => {
        fetch("/engagements/my", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => {
                const visibleEngagements = Array.isArray(data)
                    ? data.filter((engagement) => engagement?.status !== "withdrawn")
                    : [];

                setEngagements(visibleEngagements);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    useEffect(() => { fetchEngagements(); }, []);

    const downloadBriefingDoc = async (engagementId, docId, originalName) => {
        try {
            const res = await fetch(`/engagements/${engagementId}/briefing/${docId}`, {
                method: "GET",
                headers: { "Accept": "application/octet-stream" },
                credentials: "same-origin",
            });

            if (!res.ok) {
                alert("Could not download briefing document.");
                return;
            }

            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = originalName || "briefing-document";
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch {
            alert("Could not download briefing document.");
        }
    };

    const BriefingDocsList = ({ engagement }) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {engagement.briefing_docs?.length ? (
                engagement.briefing_docs.map(doc => (
                    <button
                        key={doc.id}
                        onClick={() => downloadBriefingDoc(engagement.id, doc.id, doc.original_name)}
                        style={{
                            padding: "5px 12px",
                            background: COLORS.lighter,
                            color: COLORS.primary,
                            border: `1px solid ${COLORS.border}`,
                            borderRadius: 7,
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            fontFamily: "inherit",
                            textAlign: "left",
                        }}
                    >
                        📄 {doc.original_name}
                    </button>
                ))
            ) : (
                <span style={{ fontSize: "0.75rem", color: COLORS.textMuted }}>
                    No briefing documents uploaded yet.
                </span>
            )}
        </div>
    );

    const handleWithdraw = async (id) => {
        if (!confirm("Withdraw from this engagement?")) return;
        try {
            const submitWithdraw = async (csrfToken) => fetch(`/engagements/${id}/withdraw`, {
                method: "PATCH",
                headers: {
                    ...csrfHeaders({ "Accept": "application/json", "Content-Type": "application/json" }),
                    "X-CSRF-TOKEN": csrfToken,
                },
                credentials: "same-origin",
                body: JSON.stringify({ _token: csrfToken }),
            });

            let csrfToken = requestCsrfToken();
            let res = await submitWithdraw(csrfToken);

            if (res.status === 419) {
                csrfToken = await refreshCsrfToken();
                res = await submitWithdraw(csrfToken);
            }

            if (!res.ok) {
                const contentType = res.headers.get("content-type") || "";
                const data = contentType.includes("application/json")
                    ? await res.json().catch(() => ({}))
                    : {};
                alert(data.error || data.message || "Could not withdraw from this engagement.");
                return;
            }

            setEngagements((list) => list.filter((engagement) => engagement.id !== id));
        } catch {
            alert("Network error. Could not withdraw from this engagement.");
        }
    };

    if (feedbackEngagement) return <FeedbackPage engagement={feedbackEngagement} onBack={() => { setFeedbackEngagement(null); fetchEngagements(); }} />;

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>

            {loggingHours && (
                <LogHoursModal
                    engagement={loggingHours}
                    onClose={() => setLoggingHours(null)}
                    onSaved={() => {
                        setLoggingHours(null);
                        fetchEngagements();
                    }}
                />
            )}

            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>My Engagements</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Track your active and past volunteer work</p>
            </div>

            <div style={{ padding: "24px 28px" }}>
                {loading ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                ) : engagements.length === 0 ? (
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 48, textAlign: "center" }}>
                        <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
                        <p style={{ color: COLORS.textMuted }}>No engagements yet. Apply to an opportunity to get started!</p>
                    </div>
                ) : (
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                            <thead>
                                <tr style={{ background: COLORS.surface }}>
                                    {["Opportunity", "NGO", "Status", "Hours", "Applied", "Actions"].map(h => (
                                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: `2px solid ${COLORS.border}` }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {engagements.map(e => (
                                    <tr key={e.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                                        <td style={{ padding: "12px 14px", fontWeight: 600, color: COLORS.text }}>{e.opportunity?.title}</td>
                                        <td style={{ padding: "12px 14px", color: COLORS.textMuted }}>{e.opportunity?.ngo?.org_name}</td>
                                        <td style={{ padding: "12px 14px" }}>
    <span style={{
        background: e.status === "rejected" ? "#FADBD8" : e.status === "accepted" || e.status === "briefed" ? "#D6F5E4" : e.status === "active" ? COLORS.light : COLORS.surface,
        color: e.status === "rejected" ? COLORS.danger : e.status === "accepted" || e.status === "briefed" ? COLORS.primary : e.status === "active" ? COLORS.dark : COLORS.textMuted,
        fontSize: "0.72rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20
    }}>{e.status}</span>
</td>
                                        <td style={{ padding: "12px 14px", color: COLORS.text }}>
                                            {(e.hours_logged || 0)}h
                                            {e.hours_pending ? (
                                                <span style={{ marginLeft: 6, fontSize: "0.75rem", color: COLORS.textMuted }}>
                                                    (+{e.hours_pending}h pending)
                                                </span>
                                            ) : null}
                                        </td>
                                        <td style={{ padding: "12px 14px", color: COLORS.textMuted }}>{e.applied_at?.slice(0, 10)}</td>
                                        <td style={{ padding: "12px 14px" }}>
                                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
{e.status === "briefed" && (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <BriefingDocsList engagement={e} />
        <button onClick={async () => {
            const res = await fetch(`/engagements/${e.id}/confirm-start`, {
                method: "PATCH",
                headers: { "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]')?.content }
            });
            if (res.ok) fetchEngagements();
            else alert("Could not confirm start.");
        }}
            style={{ padding: "5px 12px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 7, fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            Confirm Start →
        </button>
    </div>
)}
                                                {/* Active status actions */}
                                                {e.status === "active" && (
                                                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                                        <BriefingDocsList engagement={e} />
                                                        <button
                                                            onClick={() => setLoggingHours(e)}
                                                            disabled={e.hours_status === "pending"}
                                                            style={{ padding: "5px 12px", background: e.hours_status === "pending" ? COLORS.lighter : COLORS.surface, color: e.hours_status === "pending" ? COLORS.primary : COLORS.textMuted, border: `1px solid ${COLORS.border}`, borderRadius: 7, fontSize: "0.78rem", cursor: e.hours_status === "pending" ? "default" : "pointer", fontFamily: "inherit" }}>
                                                            {e.hours_status === "pending" ? "⏳ Pending approval" : "Log Hours"}
                                                        </button>
                                                        {e.hours_status === "approved" && (
                                                            <span style={{ fontSize: "0.72rem", color: COLORS.accent }}>✓ {e.hours_logged}h approved</span>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Completed status actions */}
                                                {e.status === "completed" && (
                                                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                                        {e.ngo_rating && (
                                                            <div>
                                                                <div style={{ fontSize: "0.72rem", color: COLORS.textMuted }}>NGO rated you</div>
                                                                <div style={{ color: "#F39C12", fontSize: "0.82rem" }}>{"★".repeat(e.ngo_rating)}</div>
                                                            </div>
                                                        )}
                                                        {!e.volunteer_rating ? (
                                                            <button onClick={() => setFeedbackEngagement(e)}
                                                                style={{ padding: "4px 10px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 7, fontSize: "0.75rem", cursor: "pointer", fontFamily: "inherit" }}>
                                                                Rate NGO
                                                            </button>
                                                        ) : (
                                                            <div>
                                                                <div style={{ fontSize: "0.72rem", color: COLORS.textMuted }}>Your rating</div>
                                                                <div style={{ color: "#F39C12", fontSize: "0.82rem" }}>{"★".repeat(e.volunteer_rating)}</div>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                                {e.status === "rejected" && (
    <span style={{ fontSize: "0.78rem", color: COLORS.danger, fontWeight: 600 }}>Application rejected</span>
)}
{e.status === "accepted" && (
    <span style={{ fontSize: "0.78rem", color: COLORS.primary, fontWeight: 600 }}>✓ Accepted — awaiting briefing</span>
)}
                                                {/* Withdraw button */}
                                                {["applied", "accepted", "briefed"].includes(e.status) && (
                                                    <button onClick={() => handleWithdraw(e.id)}
                                                        style={{ padding: "5px 12px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 7, fontSize: "0.78rem", cursor: "pointer", fontFamily: "inherit" }}>
                                                        Withdraw
                                                    </button>
                                                )}

                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

// ── FEEDBACK PAGE ─────────────────────────────────────────────────────────────

function FeedbackPage({ engagement, onBack }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    if (submitted) {
        return (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: COLORS.surface }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
                <h2 style={{ color: COLORS.dark, margin: "0 0 8px" }}>Feedback Submitted!</h2>
                <p style={{ color: COLORS.textMuted }}>Thank you for rating your experience with {engagement?.ngo}.</p>
                <button onClick={onBack} style={{ marginTop: 20, padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Back to Engagements</button>
            </div>
        );
    }

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <button onClick={onBack} style={{ background: "none", border: "none", color: COLORS.primary, cursor: "pointer", fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 600 }}>← Back</button>
            </div>
            <div style={{ padding: "24px 28px" }}>
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 28, maxWidth: 540 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👤</div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: "0.9rem", color: COLORS.text }}>{engagement?.title}</div>
                            <div style={{ fontSize: "0.78rem", color: COLORS.textMuted }}>{engagement?.ngo} · {new Date().toLocaleDateString()}</div>
                        </div>
                    </div>
                    <div style={{ marginBottom: 24 }}>
                        <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>Rate this engagement *</label>
                        <div style={{ display: "flex", gap: 8 }}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button key={star} onClick={() => setRating(star)} onMouseEnter={() => setHover(star)} onMouseLeave={() => setHover(0)}
                                    style={{ fontSize: 32, background: "none", border: "none", cursor: "pointer", color: star <= (hover || rating) ? "#F39C12" : COLORS.border, padding: "0 2px" }}>★</button>
                            ))}
                        </div>
                        {rating > 0 && <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, marginTop: 4 }}>{["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}</div>}
                    </div>
                    <div style={{ marginBottom: 20 }}>
                        <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Your Feedback</label>
                        <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your honest opinions..." rows={4}
                            style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box", resize: "vertical" }} />
                    </div>
                    <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                        <button onClick={onBack} style={{ padding: "9px 20px", background: "transparent", color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Discard</button>
                        <button disabled={rating === 0} onClick={async () => {
                          const submitFeedback = async (csrfToken) => fetch(`/engagements/${engagement?.id}/feedback`, {
                              method: "POST",
                              headers: {
                                  ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                                  "X-CSRF-TOKEN": csrfToken,
                              },
                              credentials: "same-origin",
                              body: JSON.stringify({
                                  rating,
                                  comment,
                                  type: "volunteer",
                                  _token: csrfToken,
                              }),
                          });

                          let csrfToken = requestCsrfToken();
                          let res = await submitFeedback(csrfToken);

                          if (res.status === 419) {
                              csrfToken = await refreshCsrfToken();
                              res = await submitFeedback(csrfToken);
                          }

                          if (res.ok) {
                              setSubmitted(true);
                          } else {
                              const data = await res.json().catch(() => ({}));
                              alert(data.error || data.message || "Failed to submit feedback.");
                          }
                          }}
                            style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", opacity: rating === 0 ? 0.5 : 1 }}>
                            Submit Feedback
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── PASSPORT PAGE ─────────────────────────────────────────────────────────────
function PassportPage({ user }) {
    const [passport, setPassport] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/volunteer/passport/${user?.id}`, { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => { setPassport(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const toCsvCell = (value) => {
        const stringValue = value === null || value === undefined ? "" : String(value);
        return `"${stringValue.replace(/"/g, '""')}"`;
    };

    const downloadCsvReport = () => {
        const rows = [];

        rows.push(["Volunteer Passport Report"]);
        rows.push(["Generated At", new Date().toLocaleString()]);
        rows.push(["Volunteer", passport?.name || user?.name || "-"]);
        rows.push(["Location", `${passport?.location ? `${passport.location}, ` : ""}${passport?.country || ""}`]);
        rows.push([]);

        rows.push(["Passport Summary"]);
        rows.push(["Metric", "Value"]);
        rows.push(["Total Hours", passport?.hours_logged ?? 0]);
        rows.push(["Placements", passport?.placements ?? 0]);
        rows.push(["Average Rating", passport?.avg_rating ?? "-"]);
        rows.push(["Reliability", passport?.reliability !== null && passport?.reliability !== undefined ? `${passport.reliability}%` : "-"]);
        rows.push([]);

        rows.push(["Organisations Served"]);
        rows.push(["Organisation"]);
        if (passport?.ngos_served?.length) {
            passport.ngos_served.forEach((org) => rows.push([org]));
        } else {
            rows.push(["No organisations served yet"]);
        }
        rows.push([]);

        rows.push(["Placement History"]);
        rows.push(["#", "Opportunity", "NGO", "Status", "Hours Logged", "NGO Rating"]);
        if (passport?.engagements?.length) {
            passport.engagements.forEach((engagement, index) => {
                rows.push([
                    index + 1,
                    engagement.opportunity?.title ?? "-",
                    engagement.opportunity?.ngo?.org_name ?? "-",
                    engagement.status ?? "-",
                    engagement.hours_logged ?? 0,
                    engagement.ngo_rating ?? "-",
                ]);
            });
        } else {
            rows.push(["", "No placements yet", "", "", "", ""]);
        }

        const csv = rows
            .map((row) => row.map(toCsvCell).join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `volunteer-passport-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    };

    if (loading) return (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.surface }}>
            <div style={{ color: COLORS.textMuted }}>Loading passport...</div>
        </div>
    );

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Volunteer Passport</h1>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Your verified record of service</p>
                </div>
                <button onClick={downloadCsvReport} disabled={loading || !passport}
                    style={{ padding: "7px 16px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: loading || !passport ? "default" : "pointer", fontFamily: "inherit", opacity: loading || !passport ? 0.6 : 1 }}>
                    Download report
                </button>
            </div>
            <div style={{ padding: "24px 28px" }}>
                {/* Passport Card */}
                <div style={{ background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.primary} 100%)`, borderRadius: 14, padding: 28, color: COLORS.white, marginBottom: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                            <div style={{ opacity: 0.65, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>VolunteerLink EA · Volunteer Passport</div>
                            <h2 style={{ margin: "0 0 4px", fontSize: "1.4rem" }}>{passport?.name || user?.name}</h2>
                            <div style={{ opacity: 0.75, fontSize: "0.85rem" }}>
                                {passport?.location ? `${passport.location}, ` : ""}{passport?.country}
                            </div>
                        </div>
                        <div style={{ fontSize: 48, opacity: 0.8 }}>🎖</div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 24, borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: 20 }}>
                        {[
                            { label: "Total Hours", value: passport?.hours_logged || 0 },
                            { label: "Placements", value: passport?.placements || 0 },
                            { label: "Avg Rating", value: passport?.avg_rating ? `${passport.avg_rating}★` : "—" },
                            { label: "Reliability", value: passport?.reliability ? `${passport.reliability}%` : "—" },
                        ].map((s) => (
                            <div key={s.label} style={{ textAlign: "center" }}>
                                <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>{s.value}</div>
                                <div style={{ opacity: 0.65, fontSize: "0.75rem" }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {/* NGOs Served */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Organisations Served</h3>
                        {passport?.ngos_served?.length > 0 ? (
                            passport.ngos_served.map(org => (
                                <div key={org} style={{ padding: "8px 0", borderBottom: `1px solid ${COLORS.border}`, fontSize: "0.85rem", color: COLORS.text }}>
                                    🏢 {org}
                                </div>
                            ))
                        ) : (
                            <p style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>No organisations served yet.</p>
                        )}
                    </div>

                    {/* Bio */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>About</h3>
                        {passport?.bio ? (
                            <p style={{ margin: 0, color: COLORS.text, fontSize: "0.88rem", lineHeight: 1.7 }}>{passport.bio}</p>
                        ) : (
                            <p style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>No bio added yet. Update your profile to add one.</p>
                        )}
                    </div>

                    {/* Placement History */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, gridColumn: "1 / -1" }}>
                        <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Placement History</h3>
                        {passport?.engagements?.length > 0 ? (
                            passport.engagements.map((e, i) => (
                                <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 700, color: COLORS.primary, flexShrink: 0 }}>{i + 1}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, fontSize: "0.88rem", color: COLORS.text }}>{e.opportunity?.title}</div>
                                        <div style={{ color: COLORS.textMuted, fontSize: "0.78rem" }}>{e.opportunity?.ngo?.org_name} · {e.hours_logged || 0}h logged</div>
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                                        <span style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.72rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>{e.status}</span>
                                        {e.ngo_rating && (
                                            <span style={{ color: "#F39C12", fontSize: "0.78rem" }}>{"★".repeat(e.ngo_rating)}</span>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", textAlign: "center", padding: "20px 0" }}>
                                No placements yet. Apply to opportunities to build your passport!
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── NGO APPLICATION PAGE ─────────────────────────────────────────────────────────────
function BriefingUploadForm({ engagement, onDone }) {
    const [file, setFile] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleUpload = async () => {
        if (!file) { setError("Please select a file."); return; }
        setSaving(true);
        setError("");

        const submitUpload = async (csrfToken) => {
            const formData = new FormData();
            formData.append("document", file);

            return fetch(`/engagements/${engagement.id}/briefing`, {
                method: "POST",
                headers: {
                    ...csrfHeaders({ "Accept": "application/json" }),
                    "X-CSRF-TOKEN": csrfToken,
                },
                credentials: "same-origin",
                body: formData,
            });
        };

        let csrfToken = requestCsrfToken();
        let res = await submitUpload(csrfToken);

        if (res.status === 419) {
            csrfToken = await refreshCsrfToken();
            res = await submitUpload(csrfToken);
        }

        setSaving(false);
        if (res.ok) {
            onDone();
        } else {
            const data = await res.json().catch(() => ({}));
            setError(data.error || data.message || "Upload failed.");
        }
    };

    return (
        <div>
            {error && <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 14 }}>{error}</div>}
            <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>Select Document *</label>
                <input type="file" accept=".pdf,.doc,.docx"
                    onChange={e => setFile(e.target.files[0])}
                    style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, fontFamily: "inherit", boxSizing: "border-box" }} />
                {file && <div style={{ fontSize: "0.78rem", color: COLORS.accent, marginTop: 6 }}>✓ {file.name}</div>}
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button type="button" disabled={!file || saving} onClick={handleUpload}
                    style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", opacity: !file ? 0.5 : 1 }}>
                    {saving ? "Uploading..." : "Upload & Mark Briefed"}
                </button>
            </div>
        </div>
    );
}
function NgoRatingForm({ engagement, onDone }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [hover, setHover] = useState(0);
    const [saving, setSaving] = useState(false);

    const handleSubmit = async () => {
        if (rating === 0) return;
        setSaving(true);

        const submitRating = async (csrfToken) => fetch(`/engagements/${engagement.id}/feedback`, {
            method: "POST",
            headers: {
                ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                "X-CSRF-TOKEN": csrfToken,
            },
            credentials: "same-origin",
            body: JSON.stringify({ rating, comment, type: "ngo", _token: csrfToken }),
        });

        let csrfToken = requestCsrfToken();
        let res = await submitRating(csrfToken);

        if (res.status === 419) {
            csrfToken = await refreshCsrfToken();
            res = await submitRating(csrfToken);
        }

        setSaving(false);
        if (res.ok) {
            onDone();
        } else {
            const data = await res.json().catch(() => ({}));
            alert(data.error || data.message || "Failed to submit rating.");
        }
    };

    return (
        <div>
            <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>Rating *</label>
                <div style={{ display: "flex", gap: 8 }}>
                    {[1, 2, 3, 4, 5].map(star => (
                        <button key={star} onClick={() => setRating(star)}
                            onMouseEnter={() => setHover(star)} onMouseLeave={() => setHover(0)}
                            style={{ fontSize: 32, background: "none", border: "none", cursor: "pointer", color: star <= (hover || rating) ? "#F39C12" : COLORS.border, padding: "0 2px" }}>★</button>
                    ))}
                </div>
                {rating > 0 && <div style={{ fontSize: "0.8rem", color: COLORS.textMuted, marginTop: 4 }}>{["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}</div>}
            </div>
            <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Comments</label>
                <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share your experience with this volunteer..." rows={3}
                    style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box", resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <button disabled={rating === 0 || saving} onClick={handleSubmit}
                    style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", opacity: rating === 0 ? 0.5 : 1 }}>
                    {saving ? "Submitting..." : "Submit Rating"}
                </button>
            </div>
        </div>
    );
}

function NgoApplicationsPage() {
    const [ratingEngagement, setRatingEngagement] = useState(null);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewingPassport, setViewingPassport] = useState(null);
    const [passportLoading, setPassportLoading] = useState(false);
    const [briefingEngagement, setBriefingEngagement] = useState(null);

    const fetchPassport = async (userId) => {
        setPassportLoading(true);
        setViewingPassport({});
        const res = await fetch(`/volunteer/passport/${userId}`, {
            headers: { "Accept": "application/json" }
        });
        const data = await res.json();
        setViewingPassport(data);
        setPassportLoading(false);
    };

    const fetchApplications = () => {
        fetch("/engagements/ngo", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => {
                const visibleApplications = Array.isArray(data)
                    ? data.filter((application) => application?.status !== "withdrawn")
                    : [];

                setApplications(visibleApplications);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    useEffect(() => { fetchApplications(); }, []);

    const updateStatus = async (id, status) => {
        const submitStatus = async (csrfToken) => fetch(`/engagements/${id}/status`, {
            method: "PATCH",
            headers: {
                ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                "X-CSRF-TOKEN": csrfToken,
            },
            credentials: "same-origin",
            body: JSON.stringify({ status, _token: csrfToken }),
        });

        let csrfToken = requestCsrfToken();
        let res = await submitStatus(csrfToken);

        if (res.status === 419) {
            csrfToken = await refreshCsrfToken();
            res = await submitStatus(csrfToken);
        }

        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            alert(data.error || data.message || "Could not update application status.");
            return;
        }

        fetchApplications();
    };

    const updateHoursStatus = async (id, action) => {
        const endpoint = action === "approve"
            ? `/engagements/${id}/approve-hours`
            : `/engagements/${id}/reject-hours`;

        const submitHoursStatus = async (csrfToken) => fetch(endpoint, {
            method: "PATCH",
            headers: {
                ...csrfHeaders({ "Accept": "application/json" }),
                "X-CSRF-TOKEN": csrfToken,
            },
            credentials: "same-origin",
        });

        let csrfToken = requestCsrfToken();
        let res = await submitHoursStatus(csrfToken);

        if (res.status === 419) {
            csrfToken = await refreshCsrfToken();
            res = await submitHoursStatus(csrfToken);
        }

        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            alert(data.error || data.message || "Could not update logged hours.");
            return;
        }

        fetchApplications();
    };

    const statusColor = {
        applied: COLORS.textMuted,
        accepted: COLORS.accent,
        rejected: COLORS.danger,
        active: COLORS.primary,
        completed: COLORS.primary
    };

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>

            {/* Passport Modal */}
            {viewingPassport && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
                    <div style={{ background: COLORS.white, borderRadius: 16, width: "100%", maxWidth: 560, maxHeight: "90vh", overflowY: "auto", padding: 32 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                            <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.1rem", fontWeight: 700 }}>Volunteer Passport</h2>
                            <button onClick={() => setViewingPassport(null)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.textMuted }}>✕</button>
                        </div>
                        {passportLoading ? (
                            <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                        ) : (
                            <>
                                <div style={{ background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.primary} 100%)`, borderRadius: 12, padding: 24, color: COLORS.white, marginBottom: 20 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                        <div>
                                            <div style={{ opacity: 0.65, fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>VolunteerLink EA · Passport</div>
                                            <h3 style={{ margin: "0 0 4px", fontSize: "1.2rem" }}>{viewingPassport.name}</h3>
                                            <div style={{ opacity: 0.75, fontSize: "0.82rem" }}>{viewingPassport.location ? `${viewingPassport.location}, ` : ""}{viewingPassport.country}</div>
                                        </div>
                                        <div style={{ fontSize: 36, opacity: 0.8 }}>🎖</div>
                                    </div>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 20, borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: 16 }}>
                                        {[
                                            { label: "Hours", value: viewingPassport.hours_logged || 0 },
                                            { label: "Placements", value: viewingPassport.placements || 0 },
                                            { label: "Avg rating", value: viewingPassport.avg_rating ? `${viewingPassport.avg_rating}★` : "—" },
                                            { label: "Reliability", value: viewingPassport.reliability ? `${viewingPassport.reliability}%` : "—" },
                                        ].map(s => (
                                            <div key={s.label} style={{ textAlign: "center" }}>
                                                <div style={{ fontSize: "1.3rem", fontWeight: 700 }}>{s.value}</div>
                                                <div style={{ opacity: 0.65, fontSize: "0.72rem" }}>{s.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {viewingPassport.bio && (
                                    <div style={{ marginBottom: 16 }}>
                                        <div style={{ fontSize: "0.78rem", color: COLORS.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>About</div>
                                        <p style={{ margin: 0, fontSize: "0.85rem", color: COLORS.text, lineHeight: 1.6 }}>{viewingPassport.bio}</p>
                                    </div>
                                )}
                                {viewingPassport.ngos_served?.length > 0 && (
                                    <div style={{ marginBottom: 16 }}>
                                        <div style={{ fontSize: "0.78rem", color: COLORS.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>Organisations served</div>
                                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                                            {viewingPassport.ngos_served.map(org => (
                                                <span key={org} style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.78rem", fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>{org}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {viewingPassport.engagements?.length > 0 && (
                                    <div>
                                        <div style={{ fontSize: "0.78rem", color: COLORS.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Placement history</div>
                                        {viewingPassport.engagements.map((e, i) => (
                                            <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                                                <div style={{ width: 24, height: 24, borderRadius: "50%", background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, color: COLORS.primary, flexShrink: 0 }}>{i + 1}</div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontWeight: 600, fontSize: "0.85rem", color: COLORS.text }}>{e.opportunity?.title}</div>
                                                    <div style={{ color: COLORS.textMuted, fontSize: "0.75rem" }}>{e.opportunity?.ngo?.org_name} · {e.hours_logged || 0}h</div>
                                                </div>
                                                <span style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.7rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>{e.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Rate Volunteer Modal */}
            {ratingEngagement && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
                    <div style={{ background: COLORS.white, borderRadius: 16, width: "100%", maxWidth: 460, padding: 32 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.1rem", fontWeight: 700 }}>Rate Volunteer</h2>
                            <button onClick={() => setRatingEngagement(null)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.textMuted }}>✕</button>
                        </div>
                        <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", marginBottom: 20 }}>
                            Rating <strong style={{ color: COLORS.text }}>{ratingEngagement.volunteer?.user?.name}</strong> for <strong style={{ color: COLORS.text }}>{ratingEngagement.opportunity?.title}</strong>
                        </p>
                        <NgoRatingForm engagement={ratingEngagement} onDone={() => { setRatingEngagement(null); fetchApplications(); }} />
                    </div>
                </div>
            )}
            {briefingEngagement && (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
        <div style={{ background: COLORS.white, borderRadius: 16, width: "100%", maxWidth: 460, padding: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.1rem", fontWeight: 700 }}>Upload Briefing Document</h2>
                <button onClick={() => setBriefingEngagement(null)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.textMuted }}>✕</button>
            </div>
            <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", marginBottom: 20 }}>
                Upload a briefing document for <strong style={{ color: COLORS.text }}>{briefingEngagement.volunteer?.user?.name}</strong>. Accepted formats: PDF, DOC, DOCX (max 5MB).
            </p>
            <BriefingUploadForm
                engagement={briefingEngagement}
                onDone={() => { setBriefingEngagement(null); fetchApplications(); }}
            />
        </div>
    </div>
)}

            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Applications</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Review and manage volunteer applications</p>
            </div>

            <div style={{ padding: "24px 28px" }}>
                {loading ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                ) : applications.length === 0 ? (
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 48, textAlign: "center" }}>
                        <div style={{ fontSize: 40, marginBottom: 12 }}>📥</div>
                        <p style={{ color: COLORS.textMuted }}>No applications yet. Publish an opportunity to start receiving applications.</p>
                    </div>
                ) : (
                    <div style={{ display: "grid", gap: 16 }}>
                        {applications.map(app => (
                            <div key={app.id} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                                            <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: COLORS.primary }}>
                                                {app.volunteer?.user?.name?.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div onClick={() => fetchPassport(app.volunteer?.user_id)}
                                                    style={{ fontWeight: 700, fontSize: "0.92rem", color: COLORS.primary, cursor: "pointer", textDecoration: "underline" }}>
                                                    {app.volunteer?.user?.name}
                                                </div>
                                                <div style={{ fontSize: "0.78rem", color: COLORS.textMuted }}>{app.volunteer?.user?.email}</div>
                                            </div>
                                            <span style={{ marginLeft: 8, background: COLORS.lighter, color: statusColor[app.status] || COLORS.textMuted, fontSize: "0.72rem", fontWeight: 700, padding: "2px 10px", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>{app.status}</span>
                                        </div>
                                        <div style={{ fontSize: "0.82rem", color: COLORS.textMuted, marginLeft: 46 }}>
                                            Applied for: <strong style={{ color: COLORS.text }}>{app.opportunity?.title}</strong> · {app.applied_at?.slice(0, 10)}
                                        </div>
                                    </div>

                                    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginLeft: 16, flexShrink: 0, alignItems: "flex-end" }}>

                                        {/* Hours pending approval */}
                                        {app.hours_status === "pending" && (
                                            <div style={{ display: "flex", alignItems: "center", gap: 8, background: COLORS.lighter, borderRadius: 8, padding: "6px 10px" }}>
                                                <span style={{ fontSize: "0.75rem", color: COLORS.primary, fontWeight: 600, flex: 1 }}>
                                                    ⏳ {app.hours_pending}h — {app.hours_note || "No note"}
                                                </span>
                                                <button onClick={async () => {
                                                    await updateHoursStatus(app.id, "reject");
                                                }} style={{ padding: "3px 8px", background: "transparent", color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 5, fontSize: "0.72rem", cursor: "pointer", fontFamily: "inherit" }}>
                                                    ✕
                                                </button>
                                                <button onClick={async () => {
                                                    await updateHoursStatus(app.id, "approve");
                                                }} style={{ padding: "3px 8px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 5, fontSize: "0.72rem", cursor: "pointer", fontFamily: "inherit" }}>
                                                    ✓
                                                </button>
                                            </div>
                                        )}

                                        {/* Status action buttons */}
                                        <div style={{ display: "flex", gap: 8 }}>
                                            {app.status === "applied" && (
                                                <>
                                                    <button onClick={() => updateStatus(app.id, "rejected")}
                                                        style={{ padding: "6px 14px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                        Reject
                                                    </button>
                                                    <button onClick={() => updateStatus(app.id, "accepted")}
                                                        style={{ padding: "6px 14px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                        Accept
                                                    </button>
                                                </>
                                            )}
                                            {app.status === "accepted" && (
    <button onClick={() => setBriefingEngagement(app)}
        style={{ padding: "6px 14px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
        Upload Briefing
    </button>
)}
{app.status === "briefed" && (
    <button onClick={() => updateStatus(app.id, "active")}
        style={{ padding: "6px 14px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
        Mark Active
    </button>
)}
                                            {app.status === "active" && (
                                                <button onClick={() => updateStatus(app.id, "completed")}
                                                    style={{ padding: "6px 14px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                    Mark Completed
                                                </button>
                                            )}
                                            {app.status === "completed" && !app.ngo_rating && (
                                                <button onClick={() => setRatingEngagement(app)}
                                                    style={{ padding: "6px 14px", background: COLORS.lighter, color: COLORS.primary, border: `1px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                    Rate Volunteer
                                                </button>
                                            )}
                                            {app.status === "completed" && app.ngo_rating && (
                                                <div style={{ textAlign: "right" }}>
                                                    <div style={{ fontSize: "0.72rem", color: COLORS.textMuted }}>You rated</div>
                                                    <div style={{ color: "#F39C12", fontSize: "0.85rem" }}>{"★".repeat(app.ngo_rating)}</div>
                                                    {app.volunteer_rating && (
                                                        <div style={{ marginTop: 6 }}>
                                                            <div style={{ fontSize: "0.72rem", color: COLORS.textMuted }}>Volunteer rated you</div>
                                                            <div style={{ color: "#F39C12", fontSize: "0.85rem" }}>{"★".repeat(app.volunteer_rating)}</div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// ── IMPACT DASHBOARD ──────────────────────────────────────────────────────────
function ImpactDashboard() {
    const [summary, setSummary] = useState(null);
    const [dashboardStats, setDashboardStats] = useState({
        total_volunteers: 0,
        hours_contributed: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const toCsvCell = (value) => {
        const stringValue = value === null || value === undefined ? "" : String(value);
        return `"${stringValue.replace(/"/g, '""')}"`;
    };

    const downloadCsvReport = () => {
        const rows = [];

        rows.push(["Impact Dashboard Report"]);
        rows.push(["Generated At", new Date().toLocaleString()]);
        rows.push([]);

        rows.push(["Headline Metrics"]);
        rows.push(["Metric", "Value"]);
        rows.push(["Total Hours Logged", dashboardStats?.hours_contributed ?? 0]);
        rows.push(["Volunteers Engaged", dashboardStats?.total_volunteers ?? 0]);
        rows.push(["Completed Projects", summary?.total_completed_projects ?? 0]);
        rows.push(["Average Volunteer Rating", summary?.average_volunteer_rating ?? "-"]);
        rows.push([]);

        rows.push(["Monthly Volunteer Hours"]);
        rows.push(["Month", "Hours", "Placements", "Beneficiaries"]);
        if (summary?.monthly_hours?.length) {
            summary.monthly_hours.forEach((item) => {
                rows.push([
                    item.month,
                    item.hours ?? 0,
                    item.placements ?? 0,
                    item.beneficiaries ?? 0,
                ]);
            });
        } else {
            rows.push(["No data", "", "", ""]);
        }
        rows.push([]);

        rows.push(["Top Skills Utilised"]);
        rows.push(["Skill", "Count"]);
        if (summary?.top_skills_utilised && Object.keys(summary.top_skills_utilised).length) {
            Object.entries(summary.top_skills_utilised).forEach(([skill, count]) => {
                rows.push([skill, count]);
            });
        } else {
            rows.push(["No data", ""]);
        }
        rows.push([]);

        rows.push(["Recent Completed Engagements"]);
        rows.push(["Volunteer", "Opportunity", "Hours", "Rating", "Beneficiaries"]);
        if (summary?.recent_completed?.length) {
            summary.recent_completed.forEach((item) => {
                rows.push([
                    item.volunteer_name ?? "-",
                    item.opportunity_title ?? "-",
                    item.hours_logged ?? 0,
                    item.volunteer_rating ?? "-",
                    item.impact_data?.beneficiaries_reached ?? "-",
                ]);
            });
        } else {
            rows.push(["No data", "", "", "", ""]);
        }

        const csv = rows
            .map((row) => row.map(toCsvCell).join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `impact-dashboard-report-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    };

    const fetchSummary = () => {
        Promise.all([
            fetch("/ngo/impact", { headers: { "Accept": "application/json" } }),
            fetch("/ngo/dashboard-stats", { headers: { "Accept": "application/json" } }),
        ])
            .then(async ([impactRes, statsRes]) => {
                if (!impactRes.ok) {
                    return impactRes.json()
                        .then(body => {
                            throw new Error(body?.message || "Failed to load impact data");
                        })
                        .catch(() => {
                            throw new Error("Failed to load impact data");
                        });
                }

                if (!statsRes.ok) {
                    throw new Error("Failed to load dashboard stats");
                }

                const [impactData, statsData] = await Promise.all([
                    impactRes.json(),
                    statsRes.json(),
                ]);

                if (impactData?._error) {
                    throw new Error(impactData._error);
                }

                setSummary(impactData);
                setDashboardStats(statsData);
                setLoading(false);
                setError(null);
            })
            .catch(err => { setError(err.message); setLoading(false); });
    };

    useEffect(() => {
        fetchSummary();

        // Auto-refresh every 30 seconds while the page is open
        const interval = setInterval(fetchSummary, 30000);
        return () => clearInterval(interval);
    }, []);

    // Calculate the tallest bar so all others scale relative to it
    const barMax = summary?.monthly_hours?.length
        ? Math.max(...summary.monthly_hours.map(m => m.hours), 1)
        : 1;

    // Calculate the highest skill count for proportional bars
    const skillMax = summary?.top_skills_utilised
        ? Math.max(...Object.values(summary.top_skills_utilised), 1)
        : 1;

    if (error) return (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.surface }}>
            <div style={{ textAlign: "center", color: COLORS.danger }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>⚠</div>
                <p>{error}</p>
                <button onClick={fetchSummary}
                    style={{ marginTop: 12, padding: "8px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
                    Retry
                </button>
            </div>
        </div>
    );

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Impact Dashboard</h1>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Data for funder reporting and programme review</p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={downloadCsvReport}
                        style={{ padding: "7px 16px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        Download report
                    </button>
                    <button onClick={fetchSummary}
                        style={{ padding: "7px 16px", background: COLORS.surface, color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        ↻ Refresh
                    </button>
                </div>
            </div>

            <div style={{ padding: "24px 28px" }}>

                {/* ── Headline metric cards ───────────────────────────── */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16, marginBottom: 24 }}>
                    {[
                        { icon: "⏱", label: "Total Hours Logged",    value: loading ? "—" : (dashboardStats?.hours_contributed ?? 0),                             color: COLORS.light    },
                        { icon: "👥", label: "Volunteers Engaged",    value: loading ? "—" : (dashboardStats?.total_volunteers ?? 0),                                  color: "#D6F5E4"       },
                        { icon: "🌍", label: "Completed Projects", value: loading ? "—" : (summary?.total_completed_projects ?? 0),                         color: "#EBF5EB"       },
                        { icon: "⭐", label: "Avg. Volunteer Rating", value: loading ? "—" : (summary?.average_volunteer_rating ? `${summary.average_volunteer_rating}★` : "—"), color: COLORS.light },
                    ].map(s => (
                        <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} color={s.color} />
                    ))}
                </div>

                {/* ── Monthly volunteer hours bar chart ──────────────── */}
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 20 }}>
                    <h3 style={{ margin: "0 0 20px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Monthly Volunteer Hours</h3>
                    {loading ? (
                        <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading chart...</div>
                    ) : !summary?.monthly_hours?.length ? (
                        <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>
                            No completed engagements yet. Data will appear here once volunteers complete placements.
                        </div>
                    ) : (
                        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 180, paddingBottom: 28, position: "relative" }}>
                            {summary.monthly_hours.map((m, i) => {
                                const barHeight = Math.max((m.hours / barMax) * 150, 4);
                                return (
                                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                                        <div style={{ fontSize: "0.68rem", color: COLORS.textMuted, fontWeight: 600, whiteSpace: "nowrap" }}>{m.hours}h</div>
                                        <div
                                            title={`${m.month}: ${m.hours} hours, ${m.beneficiaries} beneficiaries`}
                                            style={{
                                                width: "100%",
                                                height: barHeight,
                                                background: `linear-gradient(to top, ${COLORS.dark}, ${COLORS.primary})`,
                                                borderRadius: "4px 4px 0 0",
                                                transition: "height 0.4s ease",
                                                cursor: "default",
                                                minHeight: 4,
                                            }}
                                        />
                                        <div style={{ fontSize: "0.65rem", color: COLORS.textMuted, textAlign: "center", lineHeight: 1.2, whiteSpace: "nowrap" }}>
                                            {m.month}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* ── Full-width skills row ──────────────────────────── */}
                <div style={{ marginBottom: 20 }}>

                    {/* Top skills utilised */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <h3 style={{ margin: "0 0 16px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Top Skills Utilised</h3>
                        {loading ? (
                            <div style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>Loading...</div>
                        ) : !summary?.top_skills_utilised || Object.keys(summary.top_skills_utilised).length === 0 ? (
                            <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", margin: 0 }}>
                                Skills data will appear here once volunteers log their completed placements.
                            </p>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                {Object.entries(summary.top_skills_utilised).map(([skill, count]) => {
                                    const pct = Math.round((count / skillMax) * 100);
                                    return (
                                        <div key={skill}>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                                                <span style={{ fontSize: "0.82rem", color: COLORS.text, fontWeight: 500 }}>{skill}</span>
                                                <span style={{ fontSize: "0.76rem", color: COLORS.textMuted }}>{count}×</span>
                                            </div>
                                            <div style={{ background: COLORS.surface, borderRadius: 6, height: 8, overflow: "hidden" }}>
                                                <div style={{
                                                    width: `${pct}%`,
                                                    height: "100%",
                                                    background: COLORS.primary,
                                                    borderRadius: 6,
                                                    transition: "width 0.4s ease",
                                                }} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Beneficiaries by month
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                        <h3 style={{ margin: "0 0 16px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Beneficiaries by Month</h3>
                        {loading ? (
                            <div style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>Loading...</div>
                        ) : !summary?.monthly_hours?.length ? (
                            <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", margin: 0 }}>No data available yet.</p>
                        ) : (
                            <div style={{ overflowY: "auto", maxHeight: 200 }}>
                                {summary.monthly_hours.map((m, i) => (
                                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                                        <span style={{ fontSize: "0.82rem", color: COLORS.text, fontWeight: 500 }}>{m.month}</span>
                                        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                                            <span style={{ fontSize: "0.76rem", color: COLORS.textMuted }}>{m.hours}h logged</span>
                                            <span style={{ fontSize: "0.8rem", color: COLORS.primary, fontWeight: 700 }}>
                                                {m.beneficiaries ?? 0} reached
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    */}
                </div>

                {/* ── Recent completed engagements table ─────────────── */}
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                    <h3 style={{ margin: "0 0 16px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Recent Completed Engagements</h3>
                    {loading ? (
                        <div style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>Loading...</div>
                    ) : !summary?.recent_completed?.length ? (
                        <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", textAlign: "center", padding: "20px 0", margin: 0 }}>
                            No completed engagements yet.
                        </p>
                    ) : (
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                            <thead>
                                <tr style={{ background: COLORS.surface }}>
                                    {["Volunteer", "Opportunity", "Hours", "Rating", "Email"].map(h => (
                                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "0.75rem", fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: `2px solid ${COLORS.border}` }}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {summary.recent_completed.map(e => (
                                    <tr key={e.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                                        <td style={{ padding: "12px 14px", fontWeight: 600, color: COLORS.text }}>{e.volunteer_name}</td>
                                        <td style={{ padding: "12px 14px", color: COLORS.textMuted }}>{e.opportunity_title}</td>
                                        <td style={{ padding: "12px 14px", color: COLORS.text }}>{e.hours_logged ?? 0}h</td>
                                        <td style={{ padding: "12px 14px" }}>
                                            {e.volunteer_rating ? (
                                                <span style={{ color: "#F39C12" }}>{"★".repeat(e.volunteer_rating)}</span>
                                            ) : (
                                                <span style={{ color: COLORS.textMuted }}>—</span>
                                            )}
                                        </td>
                                        <td style={{ padding: "12px 14px", color: COLORS.text }}>
                                            {e.volunteer_email || "—"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}

// ── ADMIN USER MANAGEMENT ─────────────────────────────────────────────────────
function AdminUsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [showAddAdmin, setShowAddAdmin] = useState(false);
    const [addingAdmin, setAddingAdmin] = useState(false);
    const [addAdminError, setAddAdminError] = useState("");
    const [addAdminSuccess, setAddAdminSuccess] = useState("");
    const [newAdmin, setNewAdmin] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [deleteInput, setDeleteInput] = useState("");

    const fetchUsers = () => {
        fetch("/admin/users", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => { setUsers(Array.isArray(data) ? data : data.data || []); setLoading(false); })
            .catch(() => setLoading(false));
    };

    useEffect(() => { fetchUsers(); }, []);

    const filtered = users.filter(u => {
        const matchesSearch =
            u.name?.toLowerCase().includes(search.toLowerCase()) ||
            u.email?.toLowerCase().includes(search.toLowerCase());
        const matchesRole = roleFilter === "all" || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const suspend = async (user) => {
        const reason = prompt(`Reason for suspending ${user.name}:`);
        if (!reason) return;
        await fetch(`/admin/users/${user.id}/suspend`, {
            method: "PATCH",
            headers: csrfHeaders({ "Content-Type": "application/json" }),
            body: JSON.stringify({ reason }),
        });
        fetchUsers();
    };

    const unsuspend = async (user) => {
        await fetch(`/admin/users/${user.id}/unsuspend`, {
            method: "PATCH",
            headers: csrfHeaders({ "Content-Type": "application/json" }),
        });
        fetchUsers();
    };

    const deleteUser = async () => {
        if (deleteInput !== "DELETE") return;
        await fetch(`/admin/users/${confirmDelete.id}`, {
            method: "DELETE",
            headers: csrfHeaders(),
        });
        setConfirmDelete(null);
        setDeleteInput("");
        fetchUsers();
    };

    const resetAddAdminForm = () => {
        setNewAdmin({ name: "", email: "", password: "", password_confirmation: "" });
        setAddAdminError("");
        setAddAdminSuccess("");
    };

    const openAddAdmin = () => {
        resetAddAdminForm();
        setShowAddAdmin(true);
    };

    const closeAddAdmin = () => {
        setShowAddAdmin(false);
        resetAddAdminForm();
    };

    const createAdmin = async () => {
        if (!newAdmin.name || !newAdmin.email || !newAdmin.password || !newAdmin.password_confirmation) {
            setAddAdminError("Please fill in all fields.");
            return;
        }

        if (newAdmin.password !== newAdmin.password_confirmation) {
            setAddAdminError("Passwords do not match.");
            return;
        }

        setAddingAdmin(true);
        setAddAdminError("");

        try {
            const submitCreateAdmin = async (csrfToken) => fetch("/admin/users", {
                method: "POST",
                headers: {
                    ...csrfHeaders({ "Content-Type": "application/json", "Accept": "application/json" }),
                    "X-CSRF-TOKEN": csrfToken,
                },
                credentials: "same-origin",
                body: JSON.stringify({
                    ...newAdmin,
                    _token: csrfToken,
                }),
            });

            let csrfToken = requestCsrfToken();
            let res = await submitCreateAdmin(csrfToken);

            if (res.status === 419) {
                csrfToken = await refreshCsrfToken();
                res = await submitCreateAdmin(csrfToken);
            }

            const contentType = res.headers.get("content-type") || "";
            if (res.redirected || !contentType.includes("application/json")) {
                setAddAdminError("Session expired or unauthorized response. Please log out and log in again, then retry.");
                setAddingAdmin(false);
                return;
            }

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                const validationErrors = data?.errors
                    ? Object.values(data.errors).flat().join(" ")
                    : "";
                setAddAdminError(validationErrors || data?.message || "Failed to add administrator.");
                setAddingAdmin(false);
                return;
            }

            if (!data?.user?.id) {
                setAddAdminError("Server did not confirm user creation. Please try again.");
                setAddingAdmin(false);
                return;
            }

            setAddAdminSuccess("Administrator added successfully.");
            fetchUsers();
            setTimeout(() => {
                closeAddAdmin();
            }, 650);
        } catch {
            setAddAdminError("Network error. Please try again.");
        }

        setAddingAdmin(false);
    };

    const roleColors = {
        volunteer: { bg: "#D6F5E4", color: COLORS.primary },
        ngo: { bg: "#EBF5EB", color: COLORS.dark },
        admin: { bg: COLORS.dark, color: COLORS.white },
    };

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            {showAddAdmin && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
                    <div style={{ background: COLORS.white, borderRadius: 16, width: "100%", maxWidth: 480, padding: 32 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                            <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.1rem", fontWeight: 700 }}>Add Administrator</h2>
                            <button onClick={closeAddAdmin} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.textMuted }}>✕</button>
                        </div>

                        <p style={{ margin: "0 0 16px", color: COLORS.textMuted, fontSize: "0.84rem" }}>
                            Create a new account with administrator privileges.
                        </p>

                        {addAdminError && (
                            <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.82rem", marginBottom: 12 }}>
                                {addAdminError}
                            </div>
                        )}
                        {addAdminSuccess && (
                            <div style={{ background: "#D6F5E4", color: COLORS.primary, padding: "10px 14px", borderRadius: 8, fontSize: "0.82rem", marginBottom: 12 }}>
                                {addAdminSuccess}
                            </div>
                        )}

                        <div style={{ marginBottom: 12 }}>
                            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Full Name</label>
                            <input
                                value={newAdmin.name}
                                onChange={e => setNewAdmin(f => ({ ...f, name: e.target.value }))}
                                placeholder="Administrator name"
                                style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                            />
                        </div>

                        <div style={{ marginBottom: 12 }}>
                            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Email</label>
                            <input
                                type="email"
                                value={newAdmin.email}
                                onChange={e => setNewAdmin(f => ({ ...f, email: e.target.value }))}
                                placeholder="admin@example.org"
                                style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                            />
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                            <div>
                                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Password</label>
                                <input
                                    type="password"
                                    value={newAdmin.password}
                                    onChange={e => setNewAdmin(f => ({ ...f, password: e.target.value }))}
                                    placeholder="Minimum 8 characters"
                                    style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                                />
                            </div>
                            <div>
                                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>Confirm Password</label>
                                <input
                                    type="password"
                                    value={newAdmin.password_confirmation}
                                    onChange={e => setNewAdmin(f => ({ ...f, password_confirmation: e.target.value }))}
                                    placeholder="Repeat password"
                                    style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                                />
                            </div>
                        </div>

                        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                            <button onClick={closeAddAdmin}
                                style={{ padding: "9px 20px", background: "transparent", color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`, borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                Cancel
                            </button>
                            <button onClick={createAdmin} disabled={addingAdmin}
                                style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", opacity: addingAdmin ? 0.7 : 1 }}>
                                {addingAdmin ? "Adding..." : "Add Administrator"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirm Modal */}
            {confirmDelete && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
                    <div style={{ background: COLORS.white, borderRadius: 16, width: "100%", maxWidth: 440, padding: 32 }}>
                        <h2 style={{ margin: "0 0 8px", color: COLORS.danger, fontSize: "1.1rem", fontWeight: 700 }}>⚠ Delete Account Permanently</h2>
                        <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", marginBottom: 6 }}>
                            You are about to permanently delete <strong style={{ color: COLORS.text }}>{confirmDelete.name}</strong>'s account. This cannot be undone.
                        </p>
                        <p style={{ color: COLORS.textMuted, fontSize: "0.85rem", marginBottom: 16 }}>
                            Type <strong>DELETE</strong> below to confirm:
                        </p>
                        <input
                            value={deleteInput}
                            onChange={e => setDeleteInput(e.target.value)}
                            placeholder="Type DELETE"
                            style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.danger}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box", marginBottom: 20 }}
                        />
                        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                            <button onClick={() => { setConfirmDelete(null); setDeleteInput(""); }}
                                style={{ padding: "9px 20px", background: "transparent", color: COLORS.textMuted, border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.875rem", cursor: "pointer", fontFamily: "inherit" }}>
                                Cancel
                            </button>
                            <button onClick={deleteUser} disabled={deleteInput !== "DELETE"}
                                style={{ padding: "9px 20px", background: COLORS.danger, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", opacity: deleteInput !== "DELETE" ? 0.4 : 1 }}>
                                Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>User Management</h1>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Manage all registered platform users</p>
                </div>
            </div>

            <div style={{ padding: "24px 28px" }}>
                {/* Search and filter bar */}
                <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                    <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted }}>🔍</span>
                        <input
                            value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search by name or email..."
                            style={{ width: "100%", padding: "10px 14px 10px 36px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.white, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                        />
                    </div>
                    <select
                        value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
                        style={{ padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.white, outline: "none", fontFamily: "inherit" }}>
                        <option value="all">All Roles</option>
                        <option value="volunteer">Volunteers</option>
                        <option value="ngo">NGO Coordinators</option>
                        <option value="admin">Administrators</option>
                    </select>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                ) : (
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                            <thead>
                                <tr style={{ background: COLORS.surface }}>
                                    {["Name / Email", "Role", "Status", "Joined", "Actions"].map(h => (
                                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: `2px solid ${COLORS.border}` }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(u => (
                                    <tr key={u.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                                        <td style={{ padding: "12px 14px" }}>
                                            <div style={{ fontWeight: 600, color: COLORS.text }}>{u.name}</div>
                                            <div style={{ fontSize: "0.76rem", color: COLORS.textMuted }}>{u.email}</div>
                                        </td>
                                        <td style={{ padding: "12px 14px" }}>
                                            <span style={{ background: roleColors[u.role]?.bg || COLORS.light, color: roleColors[u.role]?.color || COLORS.dark, fontSize: "0.72rem", fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>
                                                {u.role?.toUpperCase()}
                                            </span>
                                        </td>
                                        <td style={{ padding: "12px 14px" }}>
                                            <span style={{ background: u.suspended_at ? "#FFF3CD" : "#D6F5E4", color: u.suspended_at ? "#856404" : COLORS.primary, fontSize: "0.72rem", fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>
                                                {u.suspended_at ? "Suspended" : "Active"}
                                            </span>
                                        </td>
                                        <td style={{ padding: "12px 14px", color: COLORS.textMuted, fontSize: "0.8rem" }}>
                                            {u.created_at?.slice(0, 10)}
                                        </td>
                                        <td style={{ padding: "12px 14px" }}>
                                            <div style={{ display: "flex", gap: 8 }}>
                                                {u.suspended_at ? (
                                                    <button onClick={() => unsuspend(u)}
                                                        style={{ padding: "5px 12px", background: COLORS.surface, color: COLORS.primary, border: `1px solid ${COLORS.primary}`, borderRadius: 7, fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                        Unsuspend
                                                    </button>
                                                ) : (
                                                    <button onClick={() => suspend(u)}
                                                        style={{ padding: "5px 12px", background: COLORS.surface, color: "#856404", border: "1px solid #856404", borderRadius: 7, fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                        Suspend
                                                    </button>
                                                )}
                                                <button onClick={() => { setConfirmDelete(u); setDeleteInput(""); }}
                                                    style={{ padding: "5px 12px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 7, fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={5} style={{ textAlign: "center", padding: 32, color: COLORS.textMuted }}>
                                            No users match your search.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {roleFilter === "admin" && (
                    <button
                        onClick={openAddAdmin}
                        style={{
                            position: "fixed",
                            right: 28,
                            bottom: 28,
                            padding: "12px 18px",
                            background: COLORS.primary,
                            color: COLORS.white,
                            border: "none",
                            borderRadius: 999,
                            fontSize: "0.86rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            fontFamily: "inherit",
                            boxShadow: "0 8px 22px rgba(27,67,50,0.24)",
                            zIndex: 20,
                        }}
                    >
                        + Add Administrator
                    </button>
                )}
            </div>
        </div>
    );
}

// ── ADMIN NGO VERIFICATION ────────────────────────────────────────────────────
function AdminVerificationPage() {
    const [pending, setPending] = useState([]);
    const [verified, setVerified] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState("pending");

    const fetchData = () => {
        fetch("/ngo-verification", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => {
                setPending(data.pending || []);
                setVerified(data.verified || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    useEffect(() => { fetchData(); }, []);

    const verify = async (ngo) => {
        await fetch(`/ngo-verification/${ngo.id}/verify`, {
            method: "PATCH",
            headers: csrfHeaders(),
        });
        fetchData();
    };

    const reject = async (ngo) => {
        const reason = prompt("Reason for rejection:");
        if (!reason) return;
        await fetch(`/ngo-verification/${ngo.id}/reject`, {
            method: "PATCH",
            headers: csrfHeaders({ "Content-Type": "application/json" }),
            body: JSON.stringify({ reason }),
        });
        fetchData();
    };

    const revoke = async (ngo) => {
        if (!confirm(`Revoke verification for ${ngo.org_name}?`)) return;
        await fetch(`/ngo-verification/${ngo.id}/revoke`, {
            method: "PATCH",
            headers: csrfHeaders(),
        });
        fetchData();
    };

    const NgoCard = ({ ngo, actions }) => (
        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: COLORS.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🏢</div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: "0.95rem", color: COLORS.dark }}>{ngo.org_name}</div>
                        <div style={{ fontSize: "0.76rem", color: COLORS.textMuted }}>{ngo.sector} · {ngo.location || ngo.country}</div>
                    </div>
                </div>
                {ngo.description && (
                    <p style={{ margin: "0 0 8px", fontSize: "0.82rem", color: COLORS.textMuted, lineHeight: 1.5 }}>
                        {ngo.description.slice(0, 160)}{ngo.description.length > 160 ? "..." : ""}
                    </p>
                )}
                <div style={{ fontSize: "0.76rem", color: COLORS.textMuted, display: "flex", gap: 16 }}>
                    {ngo.website && <a href={ngo.website} target="_blank" rel="noreferrer" style={{ color: COLORS.primary }}>Website →</a>}
                    {ngo.contact_email && <span>✉ {ngo.contact_email}</span>}
                    {ngo.verified_at && <span>Verified: {ngo.verified_at.slice(0, 10)}</span>}
                </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginLeft: 20, flexShrink: 0 }}>
                {actions}
            </div>
        </div>
    );

    const tabStyle = (active) => ({
        padding: "8px 20px", borderRadius: "8px 8px 0 0", border: "none", cursor: "pointer", fontFamily: "inherit",
        fontWeight: 600, fontSize: "0.85rem",
        background: active ? COLORS.white : "transparent",
        color: active ? COLORS.primary : COLORS.textMuted,
        borderBottom: active ? `2px solid ${COLORS.primary}` : "2px solid transparent",
    });

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>NGO Verification</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Review and verify NGO organisation profiles</p>
            </div>

            <div style={{ padding: "24px 28px" }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: `2px solid ${COLORS.border}` }}>
                    <button onClick={() => setTab("pending")} style={tabStyle(tab === "pending")}>
                        Pending ({pending.length})
                    </button>
                    <button onClick={() => setTab("verified")} style={tabStyle(tab === "verified")}>
                        Verified ({verified.length})
                    </button>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                ) : tab === "pending" ? (
                    pending.length === 0 ? (
                        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 48, textAlign: "center", color: COLORS.textMuted }}>
                            <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
                            <p>All NGO profiles have been reviewed. Nothing pending.</p>
                        </div>
                    ) : (
                        <div style={{ display: "grid", gap: 16 }}>
                            {pending.map(ngo => (
                                <NgoCard key={ngo.id} ngo={ngo} actions={
                                    <>
                                        <button onClick={() => reject(ngo)}
                                            style={{ padding: "8px 16px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 8, fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                            Reject
                                        </button>
                                        <button onClick={() => verify(ngo)}
                                            style={{ padding: "8px 16px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                            Verify NGO ✓
                                        </button>
                                    </>
                                } />
                            ))}
                        </div>
                    )
                ) : (
                    verified.length === 0 ? (
                        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 48, textAlign: "center", color: COLORS.textMuted }}>
                            <p>No verified NGOs yet.</p>
                        </div>
                    ) : (
                        <div style={{ display: "grid", gap: 16 }}>
                            {verified.map(ngo => (
                                <NgoCard key={ngo.id} ngo={ngo} actions={
                                    <button onClick={() => revoke(ngo)}
                                        style={{ padding: "8px 16px", background: COLORS.surface, color: COLORS.danger, border: `1px solid ${COLORS.danger}`, borderRadius: 8, fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                                        Revoke Verification
                                    </button>
                                } />
                            ))}
                        </div>
                    )
                )}
            </div>
        </div>
    );
}

// ── ADMIN AUDIT TRAIL ─────────────────────────────────────────────────────────
function AdminAuditPage() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");

    useEffect(() => {
        fetch("/audit", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => { setLogs(Array.isArray(data) ? data : data.data || []); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const actionColors = {
        "Verified NGO":    { bg: "#D6F5E4", color: COLORS.primary },
        "Rejected NGO":    { bg: "#FADBD8", color: COLORS.danger },
        "Suspended User":  { bg: "#FFF3CD", color: "#856404" },
        "Deleted User":    { bg: "#FADBD8", color: COLORS.danger },
        "Added Admin":     { bg: "#D6EAF8", color: "#1A5276" },
        "Unsuspended User":{ bg: "#D6F5E4", color: COLORS.primary },
    };

    const filtered = logs.filter(log => {
        const matchesSearch =
            log.actor_name?.toLowerCase().includes(search.toLowerCase()) ||
            log.action?.toLowerCase().includes(search.toLowerCase()) ||
            log.target?.toLowerCase().includes(search.toLowerCase());
        const matchesType = typeFilter === "all" || log.action === typeFilter;
        return matchesSearch && matchesType;
    });

    const actionTypes = [...new Set(logs.map(l => l.action))];

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Audit Trail</h1>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Complete record of all administrative actions</p>
                </div>
            </div>

            <div style={{ padding: "24px 28px" }}>
                <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                    <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted }}>🔍</span>
                        <input
                            value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search actions, actors, or targets..."
                            style={{ width: "100%", padding: "10px 14px 10px 36px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.white, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                        />
                    </div>
                    <select
                        value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                        style={{ padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.white, outline: "none", fontFamily: "inherit" }}>
                        <option value="all">All Actions</option>
                        {actionTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                ) : (
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, overflow: "hidden" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                            <thead>
                                <tr style={{ background: COLORS.surface }}>
                                    {["Timestamp", "Actor", "Action", "Target", "Reason"].map(h => (
                                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: `2px solid ${COLORS.border}` }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((log, i) => {
                                    const badge = actionColors[log.action] || { bg: COLORS.lighter, color: COLORS.textMuted };
                                    return (
                                        <tr key={log.id || i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                                            <td style={{ padding: "12px 14px", color: COLORS.textMuted, fontSize: "0.78rem", whiteSpace: "nowrap" }}>
                                                {log.created_at?.slice(0, 16).replace("T", " ")}
                                            </td>
                                            <td style={{ padding: "12px 14px", fontWeight: 600, color: COLORS.text }}>{log.actor_name}</td>
                                            <td style={{ padding: "12px 14px" }}>
                                                <span style={{ background: badge.bg, color: badge.color, fontSize: "0.72rem", fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td style={{ padding: "12px 14px", color: COLORS.textMuted }}>{log.target}</td>
                                            <td style={{ padding: "12px 14px", color: COLORS.textMuted, fontSize: "0.8rem" }}>
                                                {log.reason || "—"}
                                            </td>
                                        </tr>
                                    );
                                })}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={5} style={{ textAlign: "center", padding: 32, color: COLORS.textMuted }}>
                                            No audit records match your search.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

// ── ADMIN PLATFORM ANALYTICS ──────────────────────────────────────────────────
function AdminAnalyticsPage() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/admin/analytics", { headers: { "Accept": "application/json" } })
            .then(res => res.json())
            .then(data => { setSummary(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const barMax = summary?.registrations_over_time?.length
        ? Math.max(...summary.registrations_over_time.map(m => m.count), 1)
        : 1;

    const healthRows = [
        { metric: "Average Match Score (Platform)", value: summary?.avg_match_score ? `${Math.round(summary.avg_match_score * 100)}%` : "—", status: "healthy" },
        { metric: "No-Show Rate (Last 30 Days)", value: summary?.no_show_rate !== null && summary?.no_show_rate !== undefined ? `${summary.no_show_rate}%` : "—", status: summary?.no_show_rate > 10 ? "warn" : "healthy" },
        { metric: "Email Delivery Success Rate", value: summary?.email_delivery_rate !== null && summary?.email_delivery_rate !== undefined ? `${summary.email_delivery_rate}%` : "—", status: "healthy" },
        { metric: "Volunteer Profile Completion Rate", value: summary?.profile_completion_rate !== null && summary?.profile_completion_rate !== undefined ? `${summary.profile_completion_rate}%` : "—", status: summary?.profile_completion_rate < 60 ? "warn" : "healthy" },
        { metric: "Avg. Days from Apply → Accept", value: summary?.avg_days_to_accept !== null && summary?.avg_days_to_accept !== undefined ? `${summary.avg_days_to_accept} days` : "—", status: "healthy" },
    ];

    const toCsvCell = (value) => {
        const stringValue = value === null || value === undefined ? "" : String(value);
        return `"${stringValue.replace(/"/g, '""')}"`;
    };

    const downloadCsvReport = () => {
        const rows = [];

        rows.push(["Platform Analytics Report"]);
        rows.push(["Generated At", new Date().toLocaleString()]);
        rows.push([]);

        rows.push(["Platform-wide Metrics"]);
        rows.push(["Metric", "Value"]);
        rows.push(["Total Volunteers", summary?.total_volunteers ?? 0]);
        rows.push(["Registered NGOs", summary?.total_ngos ?? 0]);
        rows.push(["Verified NGOs", summary?.verified_ngos ?? 0]);
        rows.push(["Total Hours Logged", summary?.total_hours ?? 0]);
        rows.push(["Placements Completed", summary?.total_placements ?? 0]);
        rows.push([]);

        rows.push(["New Registrations (Monthly)"]);
        rows.push(["Month", "Count"]);
        if (summary?.registrations_over_time?.length) {
            summary.registrations_over_time.forEach((item) => {
                rows.push([item.month, item.count ?? 0]);
            });
        } else {
            rows.push(["No data", ""]);
        }
        rows.push([]);

        rows.push(["Platform Health Indicators"]);
        rows.push(["Metric", "Value", "Status"]);
        healthRows.forEach((row) => {
            rows.push([
                row.metric,
                row.value,
                row.status === "healthy" ? "Healthy" : "Monitor",
            ]);
        });

        const csv = rows
            .map((row) => row.map(toCsvCell).join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `platform-analytics-report-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    };

    return (
        <div style={{ flex: 1, background: COLORS.surface, overflowY: "auto" }}>
            <div style={{ padding: "18px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>Platform Analytics</h1>
                    <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Platform-wide operational statistics</p>
                </div>
                <button onClick={downloadCsvReport} disabled={loading || !summary}
                    style={{ padding: "7px 16px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, cursor: loading || !summary ? "default" : "pointer", fontFamily: "inherit", opacity: loading || !summary ? 0.6 : 1 }}>
                    Download report
                </button>
            </div>

            <div style={{ padding: "24px 28px" }}>
                {/* Platform-wide stat cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16, marginBottom: 24 }}>
                    {[
                        { icon: "👤", label: "Total Volunteers", value: loading ? "—" : summary?.total_volunteers ?? 0, color: COLORS.light },
                        { icon: "🏢", label: "Registered NGOs", value: loading ? "—" : summary?.total_ngos ?? 0, color: "#D6F5E4" },
                        { icon: "✅", label: "Verified NGOs", value: loading ? "—" : summary?.verified_ngos ?? 0, color: "#EBF5EB" },
                        { icon: "⏱", label: "Total Hours Logged", value: loading ? "—" : summary?.total_hours ?? 0, color: COLORS.light },
                        //{ icon: "🌍", label: "Beneficiaries Reached", value: loading ? "—" : summary?.total_beneficiaries ?? 0, color: "#D6F5E4" },
                        { icon: "📋", label: "Placements Completed", value: loading ? "—" : summary?.total_placements ?? 0, color: "#EBF5EB" },
                    ].map(s => (
                        <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} color={s.color} />
                    ))}
                </div>

                {/* Registration over time chart */}
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 20 }}>
                    <h3 style={{ margin: "0 0 20px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>New Registrations (Monthly)</h3>
                    {loading ? (
                        <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>Loading...</div>
                    ) : !summary?.registrations_over_time?.length ? (
                        <div style={{ textAlign: "center", padding: 40, color: COLORS.textMuted }}>No registration data yet.</div>
                    ) : (
                        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 160, paddingBottom: 28 }}>
                            {summary.registrations_over_time.map((m, i) => {
                                const barHeight = Math.max((m.count / barMax) * 130, 4);
                                return (
                                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                                        <div style={{ fontSize: "0.7rem", color: COLORS.textMuted, fontWeight: 600 }}>{m.count}</div>
                                        <div style={{ width: "100%", height: barHeight, background: COLORS.accent, borderRadius: "4px 4px 0 0", transition: "height 0.3s ease" }} />
                                        <div style={{ fontSize: "0.68rem", color: COLORS.textMuted, textAlign: "center", lineHeight: 1.2 }}>{m.month}</div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Health indicators table */}
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24 }}>
                    <h3 style={{ margin: "0 0 16px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>Platform Health Indicators</h3>
                    {loading ? (
                        <div style={{ color: COLORS.textMuted, fontSize: "0.85rem" }}>Loading...</div>
                    ) : (
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                            <thead>
                                <tr style={{ background: COLORS.surface }}>
                                    {["Metric", "Value", "Status"].map(h => (
                                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "0.78rem", fontWeight: 600, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: `2px solid ${COLORS.border}` }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {healthRows.map((row, i) => (
                                    <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                                        <td style={{ padding: "12px 14px", color: COLORS.text }}>{row.metric}</td>
                                        <td style={{ padding: "12px 14px", fontWeight: 600, color: COLORS.dark }}>{row.value}</td>
                                        <td style={{ padding: "12px 14px" }}>
                                            <span style={{ background: row.status === "healthy" ? "#D6F5E4" : "#FFF3CD", color: row.status === "healthy" ? COLORS.primary : "#856404", fontSize: "0.72rem", fontWeight: 700, padding: "2px 10px", borderRadius: 20 }}>
                                                {row.status === "healthy" ? "● Healthy" : "⚠ Monitor"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────

export default function Dashboard() {
    const { auth } = usePage().props;
    const user = auth.user;
    const allowedPages = new Set([
        "dashboard",
        "opportunities",
        "profile",
        "engagements",
        "passport",
        "impact",
        "applications",
        "users",
        "verification",
        "audit",
        "analytics",
    ]);

    const getInitialPage = () => {
        const requestedPage = new URLSearchParams(window.location.search).get("page");
        return requestedPage && allowedPages.has(requestedPage) ? requestedPage : "dashboard";
    };

    const [page, setPage] = useState(getInitialPage);

    const renderPage = () => {
        if (user?.role === 'admin') {
            switch (page) {
                case "dashboard":    return <AdminDashboard user={user} setPage={setPage} />;
                case "users":        return <AdminUsersPage />;
                case "verification": return <AdminVerificationPage />;
                case "audit":        return <AdminAuditPage />;
                case "analytics":    return <AdminAnalyticsPage />;
                default:             return <AdminDashboard user={user} setPage={setPage} />;
            }
        }
        switch (page) {
            case "dashboard":    return user?.role === 'ngo' ? <NgoDashboard user={user} setPage={setPage} /> : <VolunteerDashboard user={user} />;
            case "opportunities":return user?.role === 'ngo' ? <NgoOpportunitiesPage /> : <VolunteerOpportunitiesPage />;
            case "profile":      return user?.role === 'ngo' ? <NgoProfilePage user={user} /> : <ProfilePage user={user} />;
            case "engagements":  return <EngagementsPage />;
            case "passport":     return <PassportPage user={user} />;
            case "impact":       return <ImpactDashboard />;
            case "applications": return <NgoApplicationsPage />;
            default:             return user?.role === 'ngo' ? <NgoDashboard user={user} setPage={setPage} /> : <VolunteerDashboard user={user} />;
        }
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
            <Sidebar page={page} setPage={setPage} />
            <main style={{ marginLeft: 230, flex: 1, minHeight: "100vh" }}>
                {renderPage()}
            </main>
        </div>
    );
}
