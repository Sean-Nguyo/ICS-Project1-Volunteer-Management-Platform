import { useState } from "react";
import { router, usePage } from "@inertiajs/react";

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

export default function Login({ status, canResetPassword }) {
    const { errors = {} } = usePage().props;
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = () => {
        if (!email || !password) {
            setError("Please fill in all fields.");
            return;
        }

        setError("");

        router.post("/login", { email, password }, {
            onError: (formErrors) => {
                setError(formErrors.email || formErrors.password || "Authentication failed. Please try again.");
            },
        });
    };

    const authError = error || errors.email || errors.password || "";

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
                maxWidth: 420,
                boxShadow: "0 8px 32px rgba(27,67,50,0.12)",
            }}>
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                    <div style={{ width: 60, height: 60, borderRadius: 16, background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                     <svg width="34" height="34" viewBox="0 0 40 40">
                      <circle cx="14" cy="20" r="11" fill="none" stroke="#52B788" strokeWidth="4.5" />
                      <circle cx="26" cy="20" r="11" fill="none" stroke="#D8F3DC" strokeWidth="4.5" />
                     </svg>
                    </div>
                    <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.4rem", fontWeight: 700 }}>
                        Welcome back
                    </h2>
                    <p style={{ margin: "6px 0 0", color: COLORS.textMuted, fontSize: "0.85rem" }}>
                        Sign in to VolunteerLink EA
                    </p>
                </div>

                {status && (
                    <div style={{ background: COLORS.light, color: COLORS.dark, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 14 }}>
                        {status}
                    </div>
                )}

                {authError && (
                    <div style={{ background: "#FADBD8", color: COLORS.danger, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 14 }}>
                        {authError}
                    </div>
                )}

                <div style={{ marginBottom: 18 }}>
                    <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Email Address
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                    />
                </div>

                <div style={{ marginBottom: 18 }}>
                    <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.surface, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                    />
                </div>

                {canResetPassword && (
                    <div style={{ textAlign: "right", marginTop: -12, marginBottom: 18, fontSize: "0.8rem" }}>
                        <a href="/forgot-password" style={{ color: COLORS.primary, fontWeight: 500, textDecoration: "none" }}>
                            Forgot password?
                        </a>
                    </div>
                )}

                <button
                    onClick={handleSubmit}
                    style={{ width: "100%", padding: "12px 28px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "1rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
                >
                    Sign In →
                </button>

                <p style={{ textAlign: "center", marginTop: 18, fontSize: "0.83rem", color: COLORS.textMuted }}>
                    No account?{" "}
                    <a href="/register" style={{ color: COLORS.primary, fontWeight: 600, textDecoration: "none" }}>
                        Register here
                    </a>
                </p>
            </div>
        </div>
    );
}