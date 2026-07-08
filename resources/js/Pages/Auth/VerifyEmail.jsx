import { Head, Link, useForm } from '@inertiajs/react';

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

export default function VerifyEmail({ status }) {
    const handleResend = () => {
        router.post("/email/verification-notification");
    };

    const handleLogout = () => {
        router.post("/logout");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: `linear-gradient(160deg, ${COLORS.lighter} 0%, ${COLORS.light} 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
            }}
        >
            <Head title="Email Verification" />

            <div
                style={{
                    background: COLORS.white,
                    borderRadius: 18,
                    padding: 36,
                    width: "100%",
                    maxWidth: 520,
                    boxShadow: "0 8px 32px rgba(27,67,50,0.12)",
                }}
            >
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                        <svg width="32" height="32" viewBox="0 0 40 40">
                            <circle cx="14" cy="20" r="11" fill="none" stroke="#52B788" strokeWidth="4.5" />
                            <circle cx="26" cy="20" r="11" fill="none" stroke="#D8F3DC" strokeWidth="4.5" />
                        </svg>
                    </div>
                    <h2 style={{ margin: 0, color: COLORS.dark, fontSize: "1.3rem", fontWeight: 700 }}>
                        Verify your email
                    </h2>
                    <p style={{ margin: "6px 0 0", color: COLORS.textMuted, fontSize: "0.85rem" }}>
                        Confirm your account to access VolunteerLink EA.
                    </p>
                </div>

                <div style={{ marginBottom: 16, fontSize: "0.88rem", color: COLORS.textMuted, lineHeight: 1.6 }}>
                    Thanks for signing up. Before getting started, please verify your email address by clicking the link we just sent.
                    If you did not receive the email, we can send another verification link.
                </div>

                {status === 'verification-link-sent' && (
                    <div style={{ background: COLORS.light, color: COLORS.primary, padding: "10px 14px", borderRadius: 8, fontSize: "0.83rem", marginBottom: 14, fontWeight: 600 }}>
                        A new verification link has been sent to the email address you provided during registration.
                    </div>
                )}

                <form onSubmit={submit}>
                    <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                        <button
                            type="submit"
                            disabled={processing}
                            style={{
                                padding: "10px 16px",
                                background: COLORS.primary,
                                color: COLORS.white,
                                border: "none",
                                borderRadius: 8,
                                fontSize: "0.9rem",
                                fontWeight: 600,
                                cursor: processing ? "default" : "pointer",
                                opacity: processing ? 0.7 : 1,
                                fontFamily: "inherit",
                            }}
                        >
                            {processing ? 'Sending...' : 'Resend Verification Email'}
                        </button>

                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            style={{
                                background: "transparent",
                                border: "none",
                                color: COLORS.textMuted,
                                textDecoration: "underline",
                                fontSize: "0.85rem",
                                cursor: "pointer",
                                fontFamily: "inherit",
                            }}
                        >
                            Log Out
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}