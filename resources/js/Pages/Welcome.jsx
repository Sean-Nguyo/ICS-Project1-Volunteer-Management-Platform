import { router } from "@inertiajs/react";

const COLORS = {
    primary: "#2D6A4F",
    accent: "#52B788",
    dark: "#1B4332",
    white: "#FFFFFF",
};

function Logo() {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 40 40">
                    <circle cx="14" cy="20" r="11" fill="none" stroke="#1B4332" strokeWidth="4.5" />
                    <circle cx="26" cy="20" r="11" fill="none" stroke="#ffffff" strokeWidth="4.5" />
                </svg>
            </div>
            <div>
                <div style={{ color: COLORS.white, fontWeight: 700, fontSize: "1rem", lineHeight: 1 }}>VolunteerLink</div>
                <div style={{ color: COLORS.accent, fontSize: "0.65rem", letterSpacing: "0.1em" }}>EASTERN AFRICA</div>
            </div>
        </div>
    );
}

export default function Welcome({ canLogin, canRegister }) {
    return (
        <div style={{ minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", background: COLORS.dark, display: "flex", flexDirection: "column" }}>

            {/* Navbar */}
            <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 48px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <Logo />
                <div style={{ display: "flex", gap: 12 }}>
                    {canLogin && (
                        <button onClick={() => router.visit('/login')}
                            style={{ padding: "8px 20px", background: "transparent", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, fontSize: "0.875rem", fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
                            Sign In
                        </button>
                    )}
                    {canRegister && (
                        <button onClick={() => router.visit('/register')}
                            style={{ padding: "8px 20px", background: COLORS.accent, color: COLORS.dark, border: "none", borderRadius: 8, fontSize: "0.875rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                            Get Started
                        </button>
                    )}
                </div>
            </nav>

            {/* Hero */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "60px 24px" }}>
                <h1 style={{ color: COLORS.white, fontSize: "clamp(2rem, 5vw, 3.4rem)", fontWeight: 800, lineHeight: 1.12, maxWidth: 700, margin: "0 0 18px" }}>
                    Connecting volunteers with
                    <span style={{ color: COLORS.accent }}> NGOs in Eastern Africa</span>
                </h1>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", maxWidth: 500, lineHeight: 1.75, margin: "0 0 40px" }}>
                    Match your skills with opportunities across East Africa. Build a verified record of your service with the Volunteer Passport.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
                    <button onClick={() => router.visit('/register')}
                        style={{ padding: "12px 28px", background: COLORS.accent, color: COLORS.dark, border: "none", borderRadius: 10, fontSize: "0.95rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                        Join as Volunteer
                    </button>
                    <button onClick={() => router.visit('/register')}
                        style={{ padding: "12px 28px", background: "transparent", color: COLORS.white, border: "1px solid rgba(255,255,255,0.25)", borderRadius: 10, fontSize: "0.95rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        Register your NGO
                    </button>
                </div>

                {/* Features */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, maxWidth: 900, width: "100%", marginTop: 64 }}>
                    {[
                        { icon: "🔗", title: "Smart Matching", desc: "Skill and availability-based matching for every volunteer." },
                        { icon: "🎖", title: "Volunteer Passport", desc: "A portable verified record of your service history." },
                        { icon: "📊", title: "Impact Dashboard", desc: "Structured data for NGO funder reporting." },
                        { icon: "⭐", title: "Two-way Reviews", desc: "Ratings that build trust on both sides." },
                    ].map(f => (
                        <div key={f.title} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "20px 18px", textAlign: "left" }}>
                            <div style={{ fontSize: 26, marginBottom: 10 }}>{f.icon}</div>
                            <div style={{ color: COLORS.white, fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>{f.title}</div>
                            <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8rem", lineHeight: 1.6 }}>{f.desc}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div style={{ padding: "16px 48px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ color: "#F4C430", fontSize: "1rem", textShadow: "0 0 10px rgba(244,196,48,0.45)" }}>✨</span>
                        <span style={{ color: COLORS.white, fontWeight: 700, fontSize: "0.88rem" }}><i>Connect. Contribute. Create Impact</i></span>
                        <span style={{ color: "#F4C430", fontSize: "1rem", textShadow: "0 0 10px rgba(244,196,48,0.45)" }}>✨</span>
                    </div>
                <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem" }}>
                    © 2026 VolunteerLink EA. All Rights Reserved.
                </div>
            </div>
        </div>
    );
}