"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DealModalConfig {
  active: boolean;
  hotelName: string;
  discountText: string;
  image: string;
  endsAt: string;
  ctaLink: string;
}

export default function DealPromoModal() {
  const pathname = usePathname();
  const [config, setConfig] = useState<DealModalConfig | null>(null);
  const [open, setOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    if (
      pathname.startsWith("/admin") ||
      pathname.startsWith("/explore") ||
      pathname.startsWith("/dining") ||
      pathname.startsWith("/my-bookings")
    ) {
      setOpen(false);
      return;
    }
    if ((window as unknown as { __dealModalDismissed?: boolean }).__dealModalDismissed) {
      return;
    }

    let cancelled = false;
    fetch("/api/deal-modal", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: DealModalConfig) => {
        if (cancelled) return;
        const endMs = data?.endsAt ? new Date(data.endsAt).getTime() : 0;
        if (data?.active && endMs > Date.now()) {
          setConfig(data);
          setOpen(true);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useEffect(() => {
    if (!config || !open) return;
    const updateTimer = () => {
      const diff = Math.max(0, new Date(config.endsAt).getTime() - Date.now());
      if (diff <= 0) {
        setOpen(false);
        return;
      }
      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [config, open]);

  if (!open || !config || pathname.startsWith("/admin")) return null;

  const closeModal = () => {
    setOpen(false);
    (window as unknown as { __dealModalDismissed?: boolean }).__dealModalDismissed = true;
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(14, 19, 31, 0.72)",
        backdropFilter: "blur(6px)",
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
      onClick={closeModal}
    >
      <div
        style={{
          background: "#ffffff",
          color: "#111827",
          width: "100%",
          maxWidth: "460px",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 25px 60px rgba(0, 0, 0, 0.35)",
          fontFamily: '"Google Sans", Arial, Helvetica, sans-serif',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close deal"
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            zIndex: 2,
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(0,0,0,0.65)",
            color: "#ffffff",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          ×
        </button>

        <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden" }}>
          <img
            src={config.image}
            alt={config.hotelName}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              background: "#1E2B48",
              color: "#ffffff",
              padding: "6px 14px",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            {config.discountText}
          </div>
        </div>

        <div style={{ padding: "24px 26px 26px", textAlign: "center" }}>
          <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6b7280", marginBottom: "6px" }}>
            Exclusive Limited-Time Offer
          </div>
          <h2 style={{ margin: "0 0 18px", fontSize: "24px", fontWeight: 500, color: "#1E2B48" }}>
            {config.hotelName}
          </h2>

          {/* Live Rolling Countdown */}
          <style>{`
            @keyframes dealDigitRollUp {
              0% {
                transform: translateY(85%);
                opacity: 0.15;
              }
              100% {
                transform: translateY(0);
                opacity: 1;
              }
            }
            .deal-digit-roll {
              display: inline-block;
              animation: dealDigitRollUp 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
          `}</style>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "8px",
              marginBottom: "22px",
            }}
          >
            {[
              { label: "Days", val: pad(timeLeft.d) },
              { label: "Hours", val: pad(timeLeft.h) },
              { label: "Mins", val: pad(timeLeft.m) },
              { label: "Secs", val: pad(timeLeft.s) },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: "#f8fafc",
                  border: "1px solid rgba(0,0,0,0.08)",
                  padding: "10px 6px",
                }}
              >
                <div
                  style={{
                    height: "28px",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#1E2B48",
                  }}
                >
                  <span key={`t-${item.val[0]}`} className="deal-digit-roll">
                    {item.val[0]}
                  </span>
                  <span key={`o-${item.val[1]}`} className="deal-digit-roll">
                    {item.val[1]}
                  </span>
                </div>
                <div style={{ fontSize: "10px", textTransform: "uppercase", color: "#6b7280", marginTop: "2px" }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <Link
            href={
              (config.ctaLink || "/explore/coastal-haven/swimming-pool") +
              ((config.ctaLink || "").includes("?") ? "&" : "?") +
              `hotel=${encodeURIComponent(config.hotelName)}`
            }
            onClick={closeModal}
            style={{
              display: "block",
              width: "100%",
              padding: "14px 20px",
              background: "#1E2B48",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: "14.5px",
              fontWeight: 500,
              boxSizing: "border-box",
            }}
          >
            Claim This Deal →
          </Link>
        </div>
      </div>
    </div>
  );
}
