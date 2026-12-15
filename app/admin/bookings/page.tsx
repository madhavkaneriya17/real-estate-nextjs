"use client";

import React, { useEffect, useState, useMemo } from "react";

interface BookingRecord {
  id: string;
  propertyId: string;
  propertyTitle: string;
  regionName: string;
  typeName: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  guests: number;
  durationType: "days" | "months";
  durationCount: number;
  checkInDate: string;
  totalAmount: number;
  notes?: string;
  cancelReason?: string;
  status?: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

const STATUS_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  pending: { bg: "rgba(245, 158, 11, 0.15)", color: "#fbbf24", label: "Pending" },
  confirmed: { bg: "rgba(34, 197, 94, 0.15)", color: "#4ade80", label: "Confirmed" },
  completed: { bg: "rgba(59, 130, 246, 0.15)", color: "#60a5fa", label: "Completed" },
  cancelled: { bg: "rgba(239, 68, 68, 0.15)", color: "#f87171", label: "Cancelled" },
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [cancelModalId, setCancelModalId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>("");
  const [cancelError, setCancelError] = useState<string | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", { cache: "no-store" });
      const data = await res.json();
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (
    id: string,
    status: "pending" | "confirmed" | "completed" | "cancelled",
    reason?: string
  ) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, cancelReason: reason }),
      });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) =>
            b.id === id
              ? { ...b, status, ...(reason ? { cancelReason: reason } : {}) }
              : b
          )
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmCancel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cancelModalId) return;
    if (!cancelReason.trim()) {
      setCancelError("Please enter a reason for cancellation.");
      return;
    }
    setCancelError(null);
    const id = cancelModalId;
    const reason = cancelReason.trim();
    setCancelModalId(null);
    setCancelReason("");
    await updateStatus(id, "cancelled", reason);
  };

  const deleteBooking = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/bookings?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b.id !== id));
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const stats = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => (b.status || "pending") === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const revenue = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + (b.totalAmount || 0), 0);
    return { total, pending, confirmed, revenue };
  }, [bookings]);

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const st = b.status || "pending";
      if (filterStatus !== "all" && st !== filterStatus) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          b.id.toLowerCase().includes(q) ||
          b.customerName.toLowerCase().includes(q) ||
          b.customerPhone.toLowerCase().includes(q) ||
          b.propertyTitle.toLowerCase().includes(q) ||
          b.regionName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [bookings, filterStatus, search]);

  return (
    <div className="admin-page">
      <div className="admin-page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 className="admin-page-title">Rental Bookings</h1>
          <p className="admin-page-subtitle">
            Manage all customer property bookings, confirm stays, and track revenue.
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn-secondary"
          onClick={fetchBookings}
        >
          ↻ Refresh
        </button>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div className="admin-card" style={{ padding: "18px" }}>
          <div style={{ fontSize: "12px", color: "var(--adm-text-dim)" }}>Total Bookings</div>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px" }}>{stats.total}</div>
        </div>
        <div className="admin-card" style={{ padding: "18px" }}>
          <div style={{ fontSize: "12px", color: "var(--adm-text-dim)" }}>Pending Action</div>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px", color: "#fbbf24" }}>
            {stats.pending}
          </div>
        </div>
        <div className="admin-card" style={{ padding: "18px" }}>
          <div style={{ fontSize: "12px", color: "var(--adm-text-dim)" }}>Confirmed Stays</div>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px", color: "#4ade80" }}>
            {stats.confirmed}
          </div>
        </div>
        <div className="admin-card" style={{ padding: "18px" }}>
          <div style={{ fontSize: "12px", color: "var(--adm-text-dim)" }}>Est. Revenue</div>
          <div style={{ fontSize: "26px", fontWeight: 700, marginTop: "6px", color: "var(--adm-accent)" }}>
            ₹{stats.revenue.toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div
        className="admin-card"
        style={{
          padding: "16px",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {["all", "pending", "confirmed", "completed", "cancelled"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`admin-btn ${filterStatus === st ? "admin-btn-primary" : "admin-btn-secondary"}`}
              style={{ padding: "6px 14px", fontSize: "12.5px", textTransform: "capitalize" }}
            >
              {st}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="admin-input"
          placeholder="Search name, phone, ID, property..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: "280px" }}
        />
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="admin-card" style={{ padding: "40px", textAlign: "center", color: "var(--adm-text-dim)" }}>
          Loading bookings...
        </div>
      ) : filtered.length === 0 ? (
        <div className="admin-card" style={{ padding: "40px", textAlign: "center", color: "var(--adm-text-dim)" }}>
          No bookings found. When a customer books a property, it will appear here.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {filtered.map((b) => {
            const st = b.status || "pending";
            const badge = STATUS_COLORS[st] || STATUS_COLORS.pending;
            return (
              <div key={b.id} className="admin-card" style={{ padding: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--adm-accent)" }}>
                        #{b.id}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "3px 10px",
                          borderRadius: "999px",
                          background: badge.bg,
                          color: badge.color,
                        }}
                      >
                        {badge.label}
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--adm-text-dim)" }}>
                        {new Date(b.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: "18px", color: "#fff" }}>
                      {b.propertyTitle}
                    </h3>
                    <div style={{ fontSize: "13px", color: "var(--adm-text-dim)", marginTop: "2px" }}>
                      {b.regionName} • {b.typeName}
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "20px", fontWeight: 700, color: "var(--adm-accent)" }}>
                      ₹{(b.totalAmount || 0).toLocaleString("en-IN")}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--adm-text-dim)" }}>
                      {b.durationCount} {b.durationType === "months" ? "Month(s)" : "Day(s)"} • Check-in: {b.checkInDate}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "12px",
                    padding: "12px 14px",
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: "8px",
                    fontSize: "13px",
                    marginBottom: "14px",
                  }}
                >
                  <div>
                    <strong>Customer:</strong> {b.customerName}
                  </div>
                  <div>
                    <strong>Phone:</strong>{" "}
                    <a href={`tel:${b.customerPhone}`} style={{ color: "var(--adm-accent)" }}>
                      {b.customerPhone}
                    </a>
                  </div>
                  <div>
                    <strong>Guests:</strong> {b.guests}
                  </div>
                  {b.customerEmail && (
                    <div>
                      <strong>Email:</strong> {b.customerEmail}
                    </div>
                  )}
                  {b.notes && (
                    <div style={{ gridColumn: "1 / -1", color: "#d1d5db" }}>
                      <strong>Customization / Notes:</strong> {b.notes}
                    </div>
                  )}
                  {st === "cancelled" && b.cancelReason && (
                    <div style={{ gridColumn: "1 / -1", color: "#fca5a5" }}>
                      <strong>Cancel Reason:</strong> {b.cancelReason}
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                  {st === "pending" && (
                    <>
                      <button
                        type="button"
                        className="admin-btn admin-btn-primary"
                        style={{ padding: "6px 14px", fontSize: "12.5px" }}
                        disabled={updatingId === b.id}
                        onClick={() => updateStatus(b.id, "confirmed")}
                      >
                        ✓ Confirm Booking
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn-secondary"
                        style={{ padding: "6px 14px", fontSize: "12.5px", color: "#f87171" }}
                        disabled={updatingId === b.id}
                        onClick={() => {
                          setCancelModalId(b.id);
                          setCancelReason("");
                          setCancelError(null);
                        }}
                      >
                        ✕ Cancel
                      </button>
                    </>
                  )}
                  {st === "confirmed" && (
                    <>
                      <button
                        type="button"
                        className="admin-btn admin-btn-primary"
                        style={{ padding: "6px 14px", fontSize: "12.5px" }}
                        disabled={updatingId === b.id}
                        onClick={() => updateStatus(b.id, "completed")}
                      >
                        ★ Mark Completed
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn-secondary"
                        style={{ padding: "6px 14px", fontSize: "12.5px", color: "#f87171" }}
                        disabled={updatingId === b.id}
                        onClick={() => {
                          setCancelModalId(b.id);
                          setCancelReason("");
                          setCancelError(null);
                        }}
                      >
                        ✕ Cancel
                      </button>
                    </>
                  )}
                  {st === "completed" && (
                    <span style={{ fontSize: "12.5px", color: "#60a5fa", fontWeight: 600 }}>
                      ★ Stay Completed
                    </span>
                  )}
                  {st === "cancelled" && (
                    <>
                      <span style={{ fontSize: "12.5px", color: "#f87171", fontWeight: 600 }}>
                        ✕ Booking Cancelled
                      </span>
                      <button
                        type="button"
                        className="admin-btn admin-btn-secondary"
                        style={{ padding: "6px 14px", fontSize: "12.5px" }}
                        disabled={updatingId === b.id}
                        onClick={() => updateStatus(b.id, "confirmed")}
                      >
                        ↺ Re-Confirm Booking
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="admin-btn admin-btn-secondary"
                    style={{ padding: "6px 14px", fontSize: "12.5px", marginLeft: "auto", color: "#fca5a5" }}
                    disabled={updatingId === b.id}
                    onClick={() => deleteBooking(b.id)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Mandatory Cancel Reason Modal */}
      {cancelModalId && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            backdropFilter: "blur(4px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={() => setCancelModalId(null)}
        >
          <div
            className="admin-card"
            style={{ width: "100%", maxWidth: "460px", padding: "24px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: "0 0 8px", fontSize: "18px", color: "#fff" }}>
              Cancel Booking #{cancelModalId}
            </h3>
            <p style={{ margin: "0 0 16px", fontSize: "13px", color: "var(--adm-text-dim)" }}>
              Please select or enter a proper reason for cancelling this booking. This will be visible to the customer.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }}>
              {[
                "Property unavailable on selected dates",
                "Maintenance / Renovation scheduled",
                "Guest requested cancellation",
                "Incomplete verification / payment",
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="admin-btn admin-btn-secondary"
                  style={{ padding: "5px 10px", fontSize: "11.5px" }}
                  onClick={() => {
                    setCancelReason(preset);
                    setCancelError(null);
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>

            <form onSubmit={handleConfirmCancel}>
              {cancelError && (
                <div style={{ color: "#fca5a5", fontSize: "12.5px", marginBottom: "10px" }}>
                  {cancelError}
                </div>
              )}
              <textarea
                className="admin-input"
                rows={3}
                placeholder="Enter cancellation reason..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                required
                autoFocus
                style={{ width: "100%", marginBottom: "16px" }}
              />
              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="admin-btn admin-btn-secondary"
                  onClick={() => setCancelModalId(null)}
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn-primary"
                  style={{ background: "#dc2626", borderColor: "#dc2626" }}
                >
                  Confirm Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
