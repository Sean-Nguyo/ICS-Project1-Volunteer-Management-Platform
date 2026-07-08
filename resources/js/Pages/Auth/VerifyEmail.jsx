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

export default function VerifyEmail({ status }) {
    const handleResend = () => {
        router.post("/email/verification-notification");
    };

    const handleLogout = () => {
        router.post("/logout");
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
                maxWidth: 460,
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

                <div style={{ fontSize: 40, marginBottom: 16 }}></div>

                <h2 style={{ margin: "0 0 10px", color: COLORS.dark, fontSize: "1.3rem", fontWeight: 700 }}>
                    Verify your email
                </h2>

                <p style={{ color: COLORS.textMuted, fontSize: "0.88rem", lineHeight: 1.7, marginBottom: 24 }}>
                    Thanks for signing up! Before you get started, please verify your email address by clicking the link sent to you. If you didn't receive the email, we will send another one.
                </p>

                {status === "verification-link-sent" && (
                    <div style={{ background: COLORS.light, color: COLORS.primary, padding: "10px 16px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 20, fontWeight: 500 }}>
                        ✓ A new verification link has been sent to your email address.
                    </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <button
                        onClick={handleResend}
                        style={{ width: "100%", padding: "11px", background: COLORS.primary, color: COLORS.white, border: "none", borderRadius: 8, fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        Resend Verification Email
                    </button>
                    <button
                        onClick={handleLogout}
                        style={{ width: "100%", padding: "11px", background: "transparent", color: COLORS.textMuted, border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: "0.9rem", fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
}