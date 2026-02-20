import { useState } from "react";

const DEMO_DATA = {
  tenantId: "speedyship",
  orderId: "SS-85657",
  name: "Jane Doe",
  address: "123 Main Street, Toronto, ON",
  slots: [
    { label: "Morning", start: "2026-02-21T08:00:00Z", end: "2026-02-21T12:00:00Z" },
    { label: "Afternoon", start: "2026-02-21T12:00:00Z", end: "2026-02-21T16:00:00Z" },
    { label: "Evening", start: "2026-02-21T16:00:00Z", end: "2026-02-21T20:00:00Z" },
  ],
};

const CONFIG = {
  companyName: "SpeedyShip Logistics",
  headerText: "Choose Your Delivery Window",
  subHeaderText: "Select the time that works best for you.",
  buttonText: "Book This Window",
  footerText: "SpeedyShip Logistics — Fast. Reliable. Always on time.",
  confirmationTitle: "Delivery Scheduled!",
  confirmationText: "Your delivery window is locked in. We'll send a confirmation to your email.",
};

function formatDate(iso) {
  const d = new Date(iso);
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${days[d.getUTCDay()]}, ${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function formatTime(iso) {
  const d = new Date(iso);
  let h = d.getUTCHours();
  const m = d.getUTCMinutes().toString().padStart(2, "0");
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m} ${ap}`;
}

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const BigCheck = ({ color }) => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function DeliveryBooking() {
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("booking"); // booking | loading | confirmed
  const [hoveredSlot, setHoveredSlot] = useState(null);

  const handleConfirm = () => {
    setView("loading");
    setTimeout(() => setView("confirmed"), 1200);
  };

  if (view === "confirmed") {
    const slot = DEMO_DATA.slots[selected];
    return (
      <div style={{ minHeight: "100vh", background: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(37,99,235,0.04) 0%, transparent 50%)",
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none"
        }} />
        <div style={{ width: "100%", maxWidth: 560, padding: "32px 20px", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <div style={{ background: "#0F172A", borderRadius: 8, display: "inline-flex", alignItems: "center", padding: "8px 18px", gap: 8, marginBottom: 24 }}>
              <span style={{ fontSize: 18 }}>⚡</span>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Speedy</span>
              <span style={{ color: "#94A3B8", fontWeight: 400, fontSize: 16 }}>Ship</span>
            </div>
          </div>
          <div style={{
            background: "#fff", borderRadius: 12, padding: "48px 32px", textAlign: "center",
            border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.04)"
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%", background: "rgba(16,185,129,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px"
            }}>
              <BigCheck color="#10B981" />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0F172A", marginBottom: 8 }}>{CONFIG.confirmationTitle}</h2>
            <p style={{ fontSize: 15, color: "#64748B", lineHeight: 1.6, maxWidth: 360, margin: "0 auto" }}>{CONFIG.confirmationText}</p>
            <div style={{ marginTop: 24, padding: "16px 20px", background: "#F8FAFC", borderRadius: 8, textAlign: "left" }}>
              {[
                ["Order", DEMO_DATA.orderId],
                ["Window", slot.label],
                ["Date", formatDate(slot.start)],
                ["Time", `${formatTime(slot.start)} — ${formatTime(slot.end)}`],
                ["Address", DEMO_DATA.address],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 14 }}>
                  <span style={{ color: "#64748B", fontWeight: 500 }}>{label}</span>
                  <span style={{ color: "#0F172A", fontWeight: 600 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
          <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "#64748B" }}>{CONFIG.footerText}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(37,99,235,0.04) 0%, transparent 50%)",
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none"
      }} />
      <div style={{ width: "100%", maxWidth: 560, padding: "32px 20px", position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ background: "#0F172A", borderRadius: 8, display: "inline-flex", alignItems: "center", padding: "8px 18px", gap: 8 }}>
            <span style={{ fontSize: 18 }}>⚡</span>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Speedy</span>
            <span style={{ color: "#94A3B8", fontWeight: 400, fontSize: 16 }}>Ship</span>
          </div>
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: "#0F172A", letterSpacing: -0.5, marginBottom: 8 }}>{CONFIG.headerText}</h1>
          <p style={{ fontSize: 15, color: "#64748B", lineHeight: 1.5 }}>{CONFIG.subHeaderText}</p>
        </div>

        {/* Order Info */}
        <div style={{
          background: "#fff", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 12,
          padding: "16px 20px", marginBottom: 24, display: "flex", gap: 16, flexWrap: "wrap"
        }}>
          {[
            ["Order", DEMO_DATA.orderId],
            ["Name", DEMO_DATA.name],
            ["Delivery Address", DEMO_DATA.address],
          ].map(([label, value]) => (
            <div key={label} style={{ flex: label === "Delivery Address" ? "1 1 100%" : 1, minWidth: 120 }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, color: "#64748B", marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#0F172A" }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Slot Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          {DEMO_DATA.slots.map((slot, i) => {
            const isSelected = selected === i;
            const isHovered = hoveredSlot === i;
            return (
              <div
                key={i}
                onClick={() => setSelected(i)}
                onMouseEnter={() => setHoveredSlot(i)}
                onMouseLeave={() => setHoveredSlot(null)}
                style={{
                  background: isSelected ? "rgba(37,99,235,0.03)" : "#fff",
                  border: `2px solid ${isSelected || isHovered ? "#2563EB" : "rgba(0,0,0,0.06)"}`,
                  borderRadius: 12, padding: "20px 24px", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
                  transition: "all 0.2s ease", position: "relative", overflow: "hidden",
                  transform: isHovered && !isSelected ? "translateY(-2px)" : "none",
                  boxShadow: isHovered ? "0 4px 24px rgba(37,99,235,0.08)" : "none",
                }}
              >
                {isSelected && (
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: "#2563EB", borderRadius: "12px 0 0 12px" }} />
                )}
                <div>
                  <div style={{ fontSize: 17, fontWeight: 600, color: "#0F172A", marginBottom: 4 }}>{slot.label}</div>
                  <div style={{ fontSize: 13, color: "#64748B", fontWeight: 500, marginBottom: 2 }}>{formatDate(slot.start)}</div>
                  <div style={{ fontSize: 14, color: "#64748B" }}>{formatTime(slot.start)} — {formatTime(slot.end)}</div>
                </div>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  border: `2px solid ${isSelected ? "#2563EB" : isHovered ? "#2563EB" : "rgba(0,0,0,0.08)"}`,
                  background: isSelected ? "#2563EB" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  transition: "all 0.2s ease"
                }}>
                  {isSelected && <Check />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Confirm Button */}
        <button
          disabled={selected === null || view === "loading"}
          onClick={handleConfirm}
          style={{
            width: "100%", padding: "16px 24px", border: "none", borderRadius: 12,
            background: selected !== null ? "#2563EB" : "rgba(0,0,0,0.08)",
            color: selected !== null ? "#fff" : "#94A3B8",
            fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 600,
            cursor: selected !== null ? "pointer" : "not-allowed",
            transition: "all 0.2s ease", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          {view === "loading" ? (
            <div style={{
              width: 20, height: 20, border: "2.5px solid rgba(255,255,255,0.3)",
              borderTopColor: "#fff", borderRadius: "50%",
              animation: "spin 0.6s linear infinite"
            }} />
          ) : (
            selected !== null ? CONFIG.buttonText : "Select a Window"
          )}
        </button>

        <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "#64748B" }}>{CONFIG.footerText}</p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
