import { useState } from "react";
import { router } from "@inertiajs/react";

const COLORS = {
    primary: "#2D6A4F",
    accent: "#52B788",
    light: "#D8F3DC",
    lighter: "#F0FAF4",
    dark: "#1B4332",
    text: "#1A2421",
    textMuted: "#5A7A6A",
    border: "#B7DFC8",
    white: "#FFFFFF",
    danger: "#C0392B",
};

export default function ForgotPassword({ status }) {
    const [email, setEmail] = useState("");

    const handleSubmit = () => {
        router.post("/forgot-password", { email });
    };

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
                textAlign: "center",
            }}>
                {/* Logo */}
                <div style={{ width: 56, height: 56, borderRadius: 16, background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                    <svg width="32" height="32" viewBox="0 0 40 40">
                        <circle cx="14" cy="20" r="11" fill="none" stroke="#52B788" strokeWidth="4.5" />
                        <circle cx="26" cy="20" r="11" fill="none" stroke="#D8F3DC" strokeWidth="4.5" />
                    </svg>
                </div>

                <div style={{ fontSize: 36, marginBottom: 14 }}></div>

                <h2 style={{ margin: "0 0 10px", color: COLORS.dark, fontSize: "1.3rem", fontWeight: 700 }}>
                    Forgot your password?
                </h2>

                <p style={{ color: COLORS.textMuted, fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 24 }}>
                    No problem. Enter your email address and we'll send you a link to reset your password.
                </p>

                {status && (
                    <div style={{ background: COLORS.light, color: COLORS.primary, padding: "10px 16px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 20, fontWeight: 500 }}>
                        ✓ {status}
                    </div>
                )}

                <div style={{ marginBottom: 18, textAlign: "left" }}>
                    <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Email Address
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", color: COLORS.text, background: COLORS.lighter, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    style={{ width: "100%", padding: "11px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", marginBottom: 14 }}>
                    Send Reset Link
                </button>

                <a href="/login" style={{ color: COLORS.primary, fontSize: "0.83rem", fontWeight: 500, textDecoration: "none" }}>
                    ← Back to login
                </a>
            </div>
        </div>
    );
}