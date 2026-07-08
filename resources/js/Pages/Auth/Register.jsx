import { useState } from "react";
import { router } from "@inertiajs/react";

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

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        role: "volunteer",
    });
    const [error, setError] = useState("");
    const [verificationSent, setVerificationSent] = useState(false);

    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const handleSubmit = () => {
        if (!form.name || !form.email || !form.password) {
            setError("Please fill in all required fields.");
            return;
        }
        if (form.password !== form.password_confirmation) {
            setError("Passwords do not match.");
            return;
        }
        router.post("/register", form, {
            onSuccess: () => setVerificationSent(true),
            onError: (errors) => {
                setError(Object.values(errors)[0]);
            }
        });
    };

    if (verificationSent) {
        return (
            <div style={{
                minHeight: "100vh",
                background: `linear-gradient(160deg, ${COLORS.lighter} 0%, ${COLORS.light} 100%)`,
                display: "flex", alignItems: "center", justifyContent: "center", padding: 24
            }}>
                <div style={{ background: COLORS.white, borderRadius: 18, padding: 36, width: "100%", maxWidth: 420, boxShadow: "0 8px 32px rgba(27,67,50,0.12)", textAlign: "center" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>📧</div>
                    <h2 style={{ margin: "0 0 10px", color: COLORS.dark, fontSize: "1.3rem", fontWeight: 700 }}>Check your email</h2>
                    <p style={{ color: COLORS.textMuted, fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 24 }}>
                        We sent a verification link to <strong>{form.email}</strong>. Click the link in the email to activate your account.
                    </p>
                    <a href="/login" style={{ display: "inline-block", padding: "10px 24px", background: COLORS.primary, color: COLORS.white, borderRadius: 8, fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}>
                        Go to Login
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: "100vh",
            background: `linear-gradient(160deg, ${COLORS.lighter} 0%, ${COLORS.light} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
        }}>
            <div style={{
                background: COLORS.white,
                borderRadius: 18,
                padding: 36,
                width: "100%",
                maxWidth: 500,
                boxShadow: "0 8px 32px rgba(27,67,50,0.12)",
            }}>
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                        <svg width="32" height="32" viewBox="0 0 40 40">
                            <circle cx="14" cy="20" r="11" fill="none" stroke="#52B788" strokeWidth="4.5" />
                            <circle cx="26" cy="20" r="11" fill="none" stroke="#D8F3DC" strokeWidth="4.5" />
                        </svg>
                    </div>
                    <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.3rem", fontWeight: 700 }}>
                        Create your account
                    </h2>
                    <p style={{ margin: "6px 0 0", color: COLORS.textMuted, fontSize: "0.83rem" }}>
                        Join Eastern Africa's volunteer network
                    </p>
                </div>

                <div style={{ marginBottom: 18 }}>
                    <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        I am a *
                    </label>
                    <div style={{ display: "flex", gap: 10 }}>
                        {["volunteer", "ngo"].map((r) => (
                            <button
                                key={r}
                                onClick={() => setForm((f) => ({ ...f, role: r }))}
                                style={{
                                    flex: 1,
                                    padding: "10px",
                                    borderRadius: 8,
                                    border: `2px solid ${form.role === r ? COLORS.primary : COLORS.border}`,
                                    background: form.role === r ? COLORS.lighter : COLORS.white,
                                    color: form.role === r ? COLORS.primary : COLORS.textMuted,
                                    fontSize: "0.85rem",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                }}
                            >
                                {r === "volunteer" ? "Volunteer" : "NGO Coordinator"}
                            </button>
                        ))}
                    </div>
                </div>

                {error && (
                    <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 14 }}>
                        {error}
                    </div>
                )}

                {[
                    { label: "Full Name", key: "name", type: "text", placeholder: "John Wafula" },
                    { label: "Email Address", key: "email", type: "email", placeholder: "you@example.com" },
                    { label: "Password", key: "password", type: "password", placeholder: "At least 8 characters" },
                    { label: "Confirm Password", key: "password_confirmation", type: "password", placeholder: "Repeat password" },
                ].map((field) => (
                    <div key={field.key} style={{ marginBottom: 18 }}>
                        <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                            {field.label} *
                        </label>
                        <input
                            type={field.type}
                            value={form[field.key]}
                            onChange={set(field.key)}
                            placeholder={field.placeholder}
                            style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                        />
                    </div>
                ))}

                <button
                    onClick={handleSubmit}
                    style={{ width: "100%", padding: "12px 28px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "1rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
                >
                    Create Account →
                </button>

                <p style={{ textAlign: "center", marginTop: 16, fontSize: "0.82rem", color: COLORS.textMuted }}>
                    Already registered?{" "}
                    <a href="/login" style={{ color: COLORS.primary, fontWeight: 600, textDecoration: "none" }}>
                        Sign in
                    </a>
                </p>
            </div>
        </div>
    );
}