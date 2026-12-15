"use client";

import React, { useEffect, useState } from "react";

export default function AdminDealModalPage() {
  const [active, setActive] = useState(true);
  const [hotelName, setHotelName] = useState("");
  const [discountText, setDiscountText] = useState("");
  const [image, setImage] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [ctaLink, setCtaLink] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/deal-modal", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        setActive(Boolean(data.active));
        setHotelName(data.hotelName || "");
        setDiscountText(data.discountText || "");
        setImage(data.image || "");
        if (data.endsAt) {
          const d = new Date(data.endsAt);
          const localIso = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, 16);
          setEndsAt(localIso);
        }
        setCtaLink(data.ctaLink || "/gujarat-map");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setToast(null);
    try {
      const isoEndsAt = endsAt ? new Date(endsAt).toISOString() : new Date(Date.now() + 86400000).toISOString();
      const res = await fetch("/api/deal-modal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          active,
          hotelName,
          discountText,
          image,
          endsAt: isoEndsAt,
          ctaLink,
        }),
      });
      if (res.ok) {
        setToast("Deal Popup settings saved successfully!");
      } else {
        setToast("Failed to save settings.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="admin-page">Loading Deal Popup settings...</div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1 className="admin-page-title">Deal Popup Modal</h1>
        <p className="admin-page-subtitle">
          Control the promotional deal popup, hotel name, discount, image, and live countdown timer.
        </p>
      </div>

      {toast && (
        <div
          className="admin-card"
          style={{
            padding: "12px 16px",
            marginBottom: "20px",
            borderColor: "rgba(34, 197, 94, 0.4)",
            color: "#86efac",
          }}
        >
          {toast}
        </div>
      )}

      <form onSubmit={handleSave} className="admin-card" style={{ padding: "28px", maxWidth: "680px" }}>
        <div className="admin-form-group" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", background: "rgba(255,255,255,0.03)", borderRadius: "8px", marginBottom: "22px" }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: "15px", color: "#fff" }}>
              Show Deal Popup on Website
            </div>
            <div style={{ fontSize: "12.5px", color: "var(--adm-text-dim)" }}>
              Turn ON to display the countdown offer modal to visitors, or OFF to hide it.
            </div>
          </div>
          <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              style={{ width: "20px", height: "20px" }}
            />
            <span style={{ fontWeight: 700, color: active ? "#4ade80" : "#f87171" }}>
              {active ? "ON" : "OFF"}
            </span>
          </label>
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Hotel / Villa Name</label>
          <input
            type="text"
            className="admin-input"
            value={hotelName}
            onChange={(e) => setHotelName(e.target.value)}
            placeholder="e.g. Saurashtra Horizon Pool Villa"
            required
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Discount Badge Text</label>
          <input
            type="text"
            className="admin-input"
            value={discountText}
            onChange={(e) => setDiscountText(e.target.value)}
            placeholder="e.g. 25% OFF • Weekend Deal"
            required
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Image URL</label>
          <input
            type="text"
            className="admin-input"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="/assets/gujarat/saurashtra-diu-pool.jpg"
            required
          />
          {image && (
            <img
              src={image}
              alt="Preview"
              style={{ width: "100%", maxHeight: "180px", objectFit: "cover", marginTop: "10px", borderRadius: "8px" }}
            />
          )}
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Countdown End Date &amp; Time</label>
          <input
            type="datetime-local"
            className="admin-input"
            value={endsAt}
            onChange={(e) => setEndsAt(e.target.value)}
            required
          />
        </div>

        <div className="admin-form-group">
          <label className="admin-label">Button Destination Link</label>
          <input
            type="text"
            className="admin-input"
            value={ctaLink}
            onChange={(e) => setCtaLink(e.target.value)}
            placeholder="/explore/coastal-haven/swimming-pool"
            required
          />
        </div>

        <button
          type="submit"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          style={{ marginTop: "10px" }}
        >
          {saving ? "Saving..." : "Save Deal Popup Settings"}
        </button>
      </form>
    </div>
  );
}
