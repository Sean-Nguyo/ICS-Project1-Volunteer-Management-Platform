import { useState } from "react";
import { usePage, router } from "@inertiajs/react";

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
};

const allSkills = [
    "Technical", "Creative", "Administrative", "Physical",
    "Healthcare", "Education", "Legal", "Financial", "Communication",
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const slots = ["Morning", "Afternoon", "Evening"];

export default function ProfileShow() {
    const { auth } = usePage().props;
    const user = auth.user;

    const [form, setForm] = useState({
        bio: "",
        location: "",
        country: "Kenya",
        skills: [],
        availability: {},
    });
    const [saved, setSaved] = useState(false);

    const toggleSkill = (s) => {
        setForm((f) => ({
            ...f,
            skills: f.skills.includes(s) ? f.skills.filter((x) => x !== s) : [...f.skills, s],
        }));
    };

    const toggleAvail = (day, slot) => {
        setForm((f) => {
            const curr = f.availability[day] || [];
            const updated = curr.includes(slot) ? curr.filter((s) => s !== slot) : [...curr, slot];
            return { ...f, availability: { ...f.availability, [day]: updated } };
        });
    };

    const handleSave = () => {
        router.post('/profile/update', form, {
            onSuccess: () => {
                setSaved(true);
                setTimeout(() => setSaved(false), 2500);
            }
        });
    };

    return (
        <div style={{ padding: "24px 28px", background: COLORS.surface, minHeight: "100vh" }}>
            <div style={{ padding: "18px 0 24px", borderBottom: `1px solid ${COLORS.border}`, marginBottom: 24 }}>
                <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700, color: COLORS.text }}>My Profile</h1>
                <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: COLORS.textMuted }}>Keep your profile updated to get better matches</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 20 }}>
                {/* Left */}
                <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 28, textAlign: "center" }}>
                    <div style={{ width: 88, height: 88, borderRadius: "50%", background: COLORS.light, margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, color: COLORS.primary, border: `3px solid ${COLORS.accent}` }}>👤</div>
                    <div style={{ fontWeight: 700, fontSize: "1rem", color: COLORS.dark }}>{user?.name}</div>
                    <div style={{ color: COLORS.textMuted, fontSize: "0.8rem", marginBottom: 14 }}>
                        {form.location ? `${form.location}, ` : ""}{form.country}
                    </div>
                    <div style={{ textAlign: "left", marginTop: 16 }}>
                        <div style={{ fontSize: "0.78rem", color: COLORS.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Skills</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {form.skills.map((s) => (
                                <span key={s} style={{ background: COLORS.light, color: COLORS.dark, fontSize: "0.72rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>{s}</span>
                            ))}
                            {form.skills.length === 0 && <span style={{ color: COLORS.textMuted, fontSize: "0.8rem" }}>No skills selected yet</span>}
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div>
                    {/* About */}
                    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                        <h3 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: COLORS.dark }}>About Me</h3>
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Bio</label>
                            <textarea value={form.bio} onChange={(e) => setForm(f => ({ ...f, bio: e.target.value }))} placeholder="Tell NGOs about yourself..." rows={4}
                                style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box", resize: "vertical" }} />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                            <div>
                                <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Country</label>
                                <select value={form.country} onChange={(e) => setForm(f => ({ ...f, country: e.target.value }))}
                                    style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}>
                                    {["Kenya", "Uganda", "Tanzania", "Rwanda", "Ethiopia", "Somalia"].map((c) => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>City</label>
                                <input value={form.location} onChange={(e) => setForm(f => ({ ...f, location: e.target.value }))} placeholder="Nairobi"
                                    style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
                            </div>
                        </div>
                    </div>

                    {/* Skills */}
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

                    {/* Availability */}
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
                        <button onClick={handleSave}
                            style={{ padding: "9px 20px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                            Save Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}