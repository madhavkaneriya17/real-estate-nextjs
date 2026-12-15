"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import "./my-bookings.css";

interface BookingRecord {
  id: string;
  propertyTitle: string;
  regionName: string;
  typeName: string;
  customerName: string;
  customerPhone: string;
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

const STATUS_BADGE: Record<
  string,
  { bg: string; color: string; label: string }
> = {
  pending: { bg: "#fef3c7", color: "#92400e", label: "Pending Approval" },
  confirmed: { bg: "#dcfce7", color: "#166534", label: "✓ Confirmed" },
  completed: { bg: "#dbeafe", color: "#1e40af", label: "★ Completed" },
  cancelled: { bg: "#fee2e2", color: "#991b1b", label: "✕ Cancelled" },
};

export default function MyBookingsPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<BookingRecord[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const runLookup = useCallback(async (searchText: string) => {
    const q = searchText.trim();
    if (!q) return;

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch("/api/bookings", { cache: "no-store" });
      const data = await res.json();
      const all: BookingRecord[] = Array.isArray(data.bookings) ? data.bookings : [];

      const qLower = q.toLowerCase();
      const qDigits = q.replace(/\D/g, "");

      const matched = all.filter((b) => {
        if (b.id.toLowerCase() === qLower || b.id.toLowerCase().includes(qLower)) {
          return true;
        }
        const phoneDigits = (b.customerPhone || "").replace(/\D/g, "");
        if (qDigits.length >= 6 && phoneDigits.includes(qDigits)) {
          return true;
        }
        return false;
      });

      setResults(matched);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    if (idParam) {
      setQuery(idParam);
      runLookup(idParam);
    }
  }, [runLookup]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    await runLookup(query);
  };

  return (
    <div className="myb-root">
      <section className="myb-hero">
        <header className="myb-header">
          <Link href="/about" className="myb-nav-link">
            About
          </Link>
          <Link href="/" className="myb-logo" aria-label="Homepage">
            <img src="/assets/main-logo.svg" alt="PROPVISTA" />
          </Link>
          <Link href="/contact" className="myb-nav-link">
            Contact
          </Link>
        </header>

        <div className="myb-hero-content">
          <div className="myb-eyebrow">Live Booking Tracker</div>
          <h1 className="myb-title">My Bookings</h1>
          <p className="myb-subtitle">
            Enter your Phone Number or Booking Reference ID (e.g. BK-...) to check live confirmation status.
          </p>
        </div>
      </section>

      <main className="myb-main">
        <form onSubmit={handleSearch} className="myb-search-box">
          <input
            type="text"
            className="myb-input"
            placeholder="Enter Phone Number or Booking ID (e.g. BK-...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            required
          />
          <button type="submit" className="myb-btn" disabled={loading}>
            {loading ? "Checking..." : "Check Status →"}
          </button>
        </form>

        {!searched ? (
          <div className="myb-empty">
            Enter your registered phone number or booking ID above to view your bookings and live approval status.
          </div>
        ) : results.length === 0 ? (
          <div className="myb-empty">
            No bookings found for <strong>&ldquo;{query}&rdquo;</strong>. Please check your phone number or booking ID.
          </div>
        ) : (
          <div className="myb-list">
            {results.map((b) => {
              const st = b.status || "pending";
              const badge = STATUS_BADGE[st] || STATUS_BADGE.pending;
              return (
                <article key={b.id} className="myb-card">
                  <div className="myb-card-top">
                    <div>
                      <div style={{ fontSize: "12px", color: "#6b7280", marginBottom: "4px" }}>
                        Reference ID: <strong>#{b.id}</strong>
                      </div>
                      <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 500 }}>
                        {b.propertyTitle}
                      </h2>
                      <div style={{ fontSize: "13.5px", color: "#4b5563", marginTop: "3px" }}>
                        {b.regionName} • {b.typeName}
                      </div>
                    </div>

                    <span
                      className="myb-status"
                      style={{ backgroundColor: badge.bg, color: badge.color }}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div className="myb-details">
                    <div>
                      <strong>Guest Name:</strong> {b.customerName}
                    </div>
                    <div>
                      <strong>Check-in:</strong> {b.checkInDate}
                    </div>
                    <div>
                      <strong>Duration:</strong> {b.durationCount}{" "}
                      {b.durationType === "months" ? "Month(s)" : "Day(s)"}
                    </div>
                    <div>
                      <strong>Guests:</strong> {b.guests}
                    </div>
                    <div>
                      <strong>Total Amount:</strong> ₹{(b.totalAmount || 0).toLocaleString("en-IN")}
                    </div>
                    {b.notes && (
                      <div style={{ gridColumn: "1 / -1", color: "#4b5563" }}>
                        <strong>Stay Customizations:</strong> {b.notes}
                      </div>
                    )}
                    {st === "cancelled" && b.cancelReason && (
                      <div
                        style={{
                          gridColumn: "1 / -1",
                          background: "#fef2f2",
                          border: "1px solid #fecaca",
                          color: "#991b1b",
                          padding: "10px 12px",
                          fontSize: "13px",
                        }}
                      >
                        <strong>Cancellation Reason:</strong> {b.cancelReason}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
