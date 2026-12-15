"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { initReferenceEditorialAnimations } from "@/lib/reference-animations";
import {
  RENTAL_PROPERTIES,
  REGION_META,
  TYPE_LABELS,
  RentalProperty,
} from "@/data/rental-properties";
import "./explore.css";

const STAY_ADDONS = [
  { id: "chef", name: "Private Chef & Meals", price: 2500, perDay: true },
  { id: "pickup", name: "Airport / Station Pickup", price: 3000, perDay: false },
  { id: "event", name: "Pool / Lawn Event Setup", price: 5000, perDay: false },
  { id: "flex", name: "Early Check-in & Late Out", price: 1500, perDay: false },
];

const DURATION_PRESETS: Array<{ label: string; type: "days" | "months"; count: number }> = [
  { label: "Weekend (2 Days)", type: "days", count: 2 },
  { label: "5 Days", type: "days", count: 5 },
  { label: "1 Week", type: "days", count: 7 },
  { label: "1 Month", type: "months", count: 1 },
  { label: "3 Months", type: "months", count: 3 },
];

const SLIDE_DURATION_MS = 2400;

function PropertyCard({
  prop,
  onSelect,
}: {
  prop: RentalProperty;
  onSelect: (p: RentalProperty) => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  React.useEffect(() => {
    if (!isHovered || prop.images.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % prop.images.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isHovered, prop.images.length, slideIdx]);

  return (
    <article
      className="explore-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setSlideIdx(0);
      }}
    >
      <div className="explore-card-media">
        {prop.images.map((imgUrl, idx) => (
          <img
            key={idx}
            src={imgUrl}
            alt={`${prop.title} ${idx + 1}`}
            className={idx === slideIdx ? "is-active" : ""}
            loading="lazy"
          />
        ))}
        {prop.images.length > 1 && (
          <div className="explore-dots" aria-label="Property photos">
            {prop.images.map((_, idx) => {
              const isActive = idx === slideIdx;
              return (
                <button
                  key={`${idx}-${isActive && isHovered ? "run" : "idle"}`}
                  type="button"
                  className={`explore-dot-btn ${isActive ? "is-active" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(idx);
                  }}
                  aria-label={`Photo ${idx + 1}`}
                >
                  <span className="explore-dot-core" />
                  {isActive && isHovered && (
                    <svg className="explore-dot-svg" viewBox="0 0 18 18">
                      <circle className="explore-dot-track" cx="9" cy="9" r="7" />
                      <circle className="explore-dot-progress" cx="9" cy="9" r="7" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="explore-card-body">
        <div className="explore-card-location">{prop.location}</div>
        <h2 className="explore-card-title">{prop.title}</h2>
        <p className="explore-card-desc">{prop.description}</p>

        <div className="explore-card-meta">
          <span className="explore-tag">{prop.bedrooms} Bedrooms</span>
          <span className="explore-tag">Up to {prop.maxGuests} Guests</span>
          <span className="explore-tag">{prop.images.length} Photos</span>
        </div>

        <div className="explore-card-footer">
          <div className="explore-price">
            ₹{prop.pricePerDay.toLocaleString("en-IN")} <span>/ day</span>
          </div>
          <button
            type="button"
            className="explore-book-btn"
            onClick={() => onSelect(prop)}
          >
            View Photos &amp; Book →
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ExplorePropertiesPage() {
  const params = useParams<{ region: string; type: string }>();
  const rootRef = useRef<HTMLDivElement>(null);
  const regionSlug = params?.region || "coastal-haven";
  const typeSlug = params?.type || "swimming-pool";

  const regionInfo = REGION_META[regionSlug] || REGION_META["coastal-haven"];
  const typeLabel = TYPE_LABELS[typeSlug] || "Curated Stays";

  const properties = useMemo(() => {
    const exact = RENTAL_PROPERTIES.filter(
      (p) => p.regionSlug === regionSlug && p.typeSlug === typeSlug
    );
    if (exact.length > 0) return exact;
    return RENTAL_PROPERTIES.filter((p) => p.regionSlug === regionSlug);
  }, [regionSlug, typeSlug]);

  const [selectedProperty, setSelectedProperty] = useState<RentalProperty | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return initReferenceEditorialAnimations(rootRef.current);
  }, []);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [durationType, setDurationType] = useState<"days" | "months">("days");
  const [durationCount, setDurationCount] = useState<number>(2);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [checkInDate, setCheckInDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split("T")[0];
  });
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [guests, setGuests] = useState(4);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { baseRent, addonsTotal, totalAmount } = useMemo(() => {
    if (!selectedProperty) return { baseRent: 0, addonsTotal: 0, totalAmount: 0 };
    const rate =
      durationType === "months"
        ? selectedProperty.pricePerMonth
        : selectedProperty.pricePerDay;
    const base = rate * Math.max(1, durationCount);
    const daysEquivalent = durationType === "months" ? durationCount * 30 : durationCount;
    const extras = selectedAddons.reduce((sum, id) => {
      const addon = STAY_ADDONS.find((a) => a.id === id);
      if (!addon) return sum;
      return sum + (addon.perDay ? addon.price * daysEquivalent : addon.price);
    }, 0);
    return { baseRent: base, addonsTotal: extras, totalAmount: base + extras };
  }, [selectedProperty, durationType, durationCount, selectedAddons]);

  const openPropertyDetail = (prop: RentalProperty) => {
    setSelectedProperty(prop);
    setActiveImageIdx(0);
    setConfirmedId(null);
    setError(null);
    setDurationType("days");
    setDurationCount(2);
    setSelectedAddons([]);
    setGuests(Math.min(4, prop.maxGuests));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const hotelParam = sp.get("hotel");
    if (hotelParam && properties.length > 0) {
      const q = hotelParam.trim().toLowerCase();
      const matched =
        properties.find((p) => p.title.toLowerCase().includes(q) || q.includes(p.title.toLowerCase())) ||
        properties[0];
      openPropertyDetail(matched);
    }
  }, [properties]);

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProperty) return;
    setSubmitting(true);
    setError(null);

    try {
      const addonNames = selectedAddons
        .map((id) => STAY_ADDONS.find((a) => a.id === id)?.name)
        .filter(Boolean);

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: selectedProperty.id,
          propertyTitle: selectedProperty.title,
          regionName: regionInfo.name,
          typeName: typeLabel,
          customerName,
          customerPhone,
          customerEmail,
          guests,
          durationType,
          durationCount,
          checkInDate,
          totalAmount,
          notes: addonNames.length
            ? `Add-ons: ${addonNames.join(", ")}${notes ? ` | ${notes}` : ""}`
            : notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Booking failed");
      setConfirmedId(data.booking?.id || "CONFIRMED");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not complete booking");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className="explore-root"
      style={
        {
          "--category-color": regionInfo.bg,
          "--category-color-muted": regionInfo.muted,
        } as React.CSSProperties
      }
    >
      <section className="explore-hero">
        <header className="explore-header">
          <Link href="/about" className="explore-nav-link">
            About
          </Link>
          <Link href="/" className="explore-logo" aria-label="Homepage">
            <img src="/assets/main-logo.svg" alt="PROPVISTA" />
          </Link>
          <Link href="/contact" className="explore-nav-link">
            Contact
          </Link>
        </header>

        <div className="explore-hero-content">
          <div className="explore-breadcrumb">
            <Link href={regionInfo.backPath}>← Back to {regionInfo.name}</Link>
            <span>/</span>
            <span>{typeLabel}</span>
            {selectedProperty && (
              <>
                <span>/</span>
                <span>{selectedProperty.title}</span>
              </>
            )}
          </div>
          <h1 className="explore-title">
            {selectedProperty ? selectedProperty.title : `${typeLabel} in ${regionInfo.name}`}
          </h1>
          <p className="explore-subtitle">
            {selectedProperty
              ? `${selectedProperty.location} • ${selectedProperty.bedrooms} Bedrooms • Up to ${selectedProperty.maxGuests} Guests`
              : `Compare ${properties.length} curated ${typeLabel.toLowerCase()} options in ${regionInfo.name}. Select any property to view interior & exterior photos, included facilities, and book.`}
          </p>
        </div>
      </section>

      <main className="explore-main">
        {!selectedProperty ? (
          <div className="explore-grid">
            {properties.map((prop) => (
              <PropertyCard
                key={prop.id}
                prop={prop}
                onSelect={openPropertyDetail}
              />
            ))}
          </div>
        ) : (
          <div>
            <button
              type="button"
              className="detail-back-btn"
              onClick={() => setSelectedProperty(null)}
            >
              ← Back to all {typeLabel} options
            </button>

            <div className="detail-layout">
              <div>
                <div className="detail-gallery-main">
                  <img
                    src={selectedProperty.images[activeImageIdx] || selectedProperty.image}
                    alt={`${selectedProperty.title} view ${activeImageIdx + 1}`}
                  />
                </div>

                <div className="detail-gallery-thumbs">
                  {selectedProperty.images.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`detail-thumb-btn ${activeImageIdx === idx ? "is-active" : ""}`}
                      onClick={() => setActiveImageIdx(idx)}
                    >
                      <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} />
                    </button>
                  ))}
                </div>

                <h2 className="detail-section-title">About This Property</h2>
                <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#4b5563" }}>
                  {selectedProperty.description}
                </p>

                <h2 className="detail-section-title">What&apos;s Included</h2>
                <div className="detail-amenities-grid">
                  <div className="detail-amenity-item">
                    ✓ {selectedProperty.bedrooms} Spacious Bedrooms
                  </div>
                  <div className="detail-amenity-item">
                    ✓ Up to {selectedProperty.maxGuests} Guests Capacity
                  </div>
                  {selectedProperty.amenities.map((item) => (
                    <div key={item} className="detail-amenity-item">
                      ✓ {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-booking-panel">
                {confirmedId ? (
                  <div style={{ textAlign: "center", padding: "16px 0" }}>
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "50%",
                        background: regionInfo.bg,
                        color: "#fff",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "26px",
                        marginBottom: "16px",
                      }}
                    >
                      ✓
                    </div>
                    <h2 style={{ margin: "0 0 8px", fontSize: "24px" }}>Booking Confirmed!</h2>
                    <p style={{ color: "#4b5563", margin: "0 0 18px", fontSize: "14px" }}>
                      Reference ID: <strong>{confirmedId}</strong>
                    </p>
                    <div
                      style={{
                        background: "#f8fafc",
                        padding: "16px",
                        textAlign: "left",
                        fontSize: "14px",
                        lineHeight: 1.7,
                        marginBottom: "22px",
                      }}
                    >
                      <div><strong>Property:</strong> {selectedProperty.title}</div>
                      <div><strong>Check-in:</strong> {checkInDate}</div>
                      <div>
                        <strong>Duration:</strong> {durationCount}{" "}
                        {durationType === "months" ? "Month(s)" : "Day(s)"}
                      </div>
                      <div>
                        <strong>Total Amount:</strong> ₹{totalAmount.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <Link
                      href={`/dining?bookingId=${encodeURIComponent(confirmedId)}&region=${encodeURIComponent(regionSlug)}`}
                      className="explore-book-btn"
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "center",
                        textDecoration: "none",
                        marginBottom: "10px",
                        boxSizing: "border-box",
                      }}
                    >
                      Add Food / Dining &amp; Kitchen Saman →
                    </Link>
                    <Link
                      href={`/my-bookings?id=${encodeURIComponent(confirmedId)}`}
                      className="explore-book-btn"
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "center",
                        textDecoration: "none",
                        background: "transparent",
                        color: regionInfo.bg,
                        border: `1px solid ${regionInfo.bg}`,
                        boxSizing: "border-box",
                      }}
                    >
                      Skip &amp; Track Live Status →
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleBookSubmit}>
                    <h3 style={{ margin: "0 0 16px", fontSize: "20px", color: regionInfo.bg }}>
                      Customize &amp; Book Your Stay
                    </h3>

                    {error && (
                      <div
                        style={{
                          background: "#fef2f2",
                          border: "1px solid #fecaca",
                          color: "#b91c1c",
                          padding: "10px 12px",
                          fontSize: "13px",
                          marginBottom: "16px",
                        }}
                      >
                        {error}
                      </div>
                    )}

                    <div className="booking-field">
                      <label>1. Quick Stay Duration</label>
                      <div className="booking-presets">
                        {DURATION_PRESETS.map((preset) => {
                          const active =
                            durationType === preset.type && durationCount === preset.count;
                          return (
                            <button
                              key={preset.label}
                              type="button"
                              className={`booking-preset-pill ${active ? "is-active" : ""}`}
                              onClick={() => {
                                setDurationType(preset.type);
                                setDurationCount(preset.count);
                              }}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="booking-form-row">
                      <div className="booking-field">
                        <label>Custom {durationType === "months" ? "Months" : "Days"}</label>
                        <div className="booking-stepper">
                          <button
                            type="button"
                            onClick={() => setDurationCount((c) => Math.max(1, c - 1))}
                          >
                            −
                          </button>
                          <span>
                            {durationCount} {durationType === "months" ? "Month(s)" : "Day(s)"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDurationCount((c) => c + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="booking-field">
                        <label>Check-in Date</label>
                        <input
                          type="date"
                          value={checkInDate}
                          onChange={(e) => setCheckInDate(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="booking-field">
                      <label>2. Customize Your Stay (Add-ons)</label>
                      <div className="booking-addons">
                        {STAY_ADDONS.map((addon) => {
                          const isSelected = selectedAddons.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              className={`booking-addon-chip ${isSelected ? "is-selected" : ""}`}
                              onClick={() => toggleAddon(addon.id)}
                            >
                              <span className="booking-addon-name">
                                {isSelected ? "✓ " : "+ "}
                                {addon.name}
                              </span>
                              <span className="booking-addon-price">
                                +₹{addon.price.toLocaleString("en-IN")}
                                {addon.perDay ? "/day" : " flat"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="booking-form-row">
                      <div className="booking-field">
                        <label>Your Name</label>
                        <input
                          type="text"
                          placeholder="Enter full name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="booking-field">
                        <label>Phone / WhatsApp</label>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="booking-form-row">
                      <div className="booking-field">
                        <label>Guests (Max {selectedProperty.maxGuests})</label>
                        <input
                          type="number"
                          min={1}
                          max={selectedProperty.maxGuests}
                          value={guests}
                          onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                          required
                        />
                      </div>

                      <div className="booking-field">
                        <label>Email (Optional)</label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="booking-field">
                      <label>Special Requests (Optional)</label>
                      <textarea
                        rows={2}
                        placeholder="Any event, meals, or check-in timing notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>

                    <div className="booking-summary">
                      <div>
                        <div style={{ fontSize: "12px", color: "#6b7280" }}>
                          Base: ₹{baseRent.toLocaleString("en-IN")}
                          {addonsTotal > 0 ? ` + Add-ons: ₹${addonsTotal.toLocaleString("en-IN")}` : ""}
                        </div>
                        <div style={{ fontSize: "22px", fontWeight: 600, color: regionInfo.bg }}>
                          ₹{totalAmount.toLocaleString("en-IN")}
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="explore-book-btn"
                        disabled={submitting}
                      >
                        {submitting ? "Booking..." : "Confirm Booking"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
