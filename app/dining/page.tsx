"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { initReferenceEditorialAnimations } from "@/lib/reference-animations";
import "./dining.css";

interface RegionDining {
  slug: string;
  name: string;
  color: string;
  headline: string;
  description: string;
  dishes: string[];
  chefNote: string;
  image: string;
  explorePath: string;
}

const REGION_DINING: RegionDining[] = [
  {
    slug: "coastal-haven",
    name: "Saurashtra",
    color: "#1E2B48",
    headline: "Authentic Kathiawadi & Coastal Feast",
    description:
      "Experience slow-cooked Kathiawadi delicacies, fresh Gir Kesar mango desserts, and open-air coastal grills prepared fresh by local master chefs right inside your villa.",
    dishes: ["Kathiawadi Thali", "Lasaniya Batata", "Bajra Rotlo & Makkhan", "Gir Kesar Ras", "Coastal Grill"],
    chefNote: "100% Pure Veg & Jain-friendly kitchens available on request.",
    image: "/assets/gujarat/saurashtra-diu-pool.jpg",
    explorePath: "/coastal-haven",
  },
  {
    slug: "serene-greens",
    name: "South Gujarat",
    color: "#36614D",
    headline: "Surti Delicacies & Organic Forest-to-Table",
    description:
      "From winter-special Surti Undhiyu and artisanal Ghari to organic farm-to-table meals in Saputara and Dang, enjoy vibrant South Gujarat flavors surrounded by nature.",
    dishes: ["Surti Undhiyu", "Surti Ghari", "Ponkh & Sev", "Organic Dang Thali", "Herbal Infusions"],
    chefNote: "Sourced daily from local organic orchards and farms.",
    image: "/assets/gujarat/south-saputara-resort.jpg",
    explorePath: "/serene-greens",
  },
  {
    slug: "urban-luxe",
    name: "Central Gujarat",
    color: "#2D1C2D",
    headline: "Ahmedabadi Heritage & Gourmet Fine Dining",
    description:
      "Indulge in royal Gujarati heritage platters alongside curated international fusion menus, artisanal mocktails, and private rooftop dinners in Ahmedabad & Vadodara.",
    dishes: ["Heritage Gujarati Thali", "Dal Dhokli", "Gourmet Continental", "Artisanal Desserts", "Mocktail Bar"],
    chefNote: "Ideal for executive dinners, family celebrations, and private events.",
    image: "/assets/gujarat/vadodara-laxmi-vilas-1.jpg",
    explorePath: "/urban-luxe",
  },
  {
    slug: "limited-edition",
    name: "North Gujarat & Kutch",
    color: "#2B2622",
    headline: "Kutchi Royal Thali & Desert Bonfire BBQ",
    description:
      "Savor traditional Kutchi flavors under starlit desert skies — featuring live charcoal bonfire grills, earthen-pot curries, and authentic Kutchi sweets.",
    dishes: ["Kutchi Royal Thali", "Desert Bonfire BBQ", "Kutchi Dabeli", "Khichdo & Kadhi", "Gulab Pak"],
    chefNote: "Prepared over traditional wood-fire & charcoal setups.",
    image: "/assets/gujarat/kutch-rann-resort.jpg",
    explorePath: "/limited-edition",
  },
];

const EXPERIENCES = [
  {
    title: "Private Villa Chef",
    price: 1500,
    desc: "Dedicated chef stationed at your villa preparing customized breakfast, lunch, and dinner.",
  },
  {
    title: "Poolside & Lawn Bonfire BBQ",
    price: 1200,
    desc: "Live charcoal grill, tandoor platters, and acoustic evening setup by the pool or garden.",
  },
  {
    title: "Traditional Regional Thali",
    price: 950,
    desc: "Authentic multi-course regional feast served in traditional brass & copperware.",
  },
];

const GROCERY_ITEMS = [
  "Milk, Tea & Coffee Kit",
  "Butter, Bread & Jam",
  "Cooking Oil & Basic Spices",
  "Fresh Seasonal Vegetables",
  "Rice, Atta & Dal",
  "Charcoal & BBQ Grill Kit",
  "Mineral Water & Ice",
];

export default function DiningPage() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [activeSlug, setActiveSlug] = useState("coastal-haven");
  const [diet, setDiet] = useState("Pure Veg");
  const [mealPlan, setMealPlan] = useState<"breakfast" | "dinner" | "full" | "custom">("full");
  const [customMealNote, setCustomMealNote] = useState("");
  const [guests, setGuests] = useState(6);

  // Self-cooking grocery list ("Khud kuch banana hai")
  const [selfCook, setSelfCook] = useState(false);
  const [selectedGroceries, setSelectedGroceries] = useState<string[]>([]);
  const [customGrocery, setCustomGrocery] = useState("");
  const [savingDining, setSavingDining] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const bId = params.get("bookingId");
    const reg = params.get("region");
    if (bId) setBookingId(bId);
    if (reg && REGION_DINING.some((r) => r.slug === reg)) {
      setActiveSlug(reg);
    }
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    return initReferenceEditorialAnimations(rootRef.current);
  }, []);

  const toggleGrocery = (item: string) => {
    setSelectedGroceries((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSaveDining = async () => {
    const parts: string[] = [];
    parts.push(`Food: ${diet}, Plan: ${mealPlan} (${guests} guests)`);
    if (mealPlan === "custom" && customMealNote.trim()) {
      parts.push(`Custom Menu: ${customMealNote.trim()}`);
    }
    if (selfCook) {
      const items = [...selectedGroceries];
      if (customGrocery.trim()) items.push(customGrocery.trim());
      parts.push(`Self-Cook Kitchen Saman: ${items.length ? items.join(", ") : "Basic Kitchen"}`);
    }
    const diningSummary = parts.join(" | ");

    if (bookingId) {
      setSavingDining(true);
      try {
        await fetch("/api/bookings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: bookingId, diningNotes: diningSummary }),
        });
      } finally {
        setSavingDining(false);
      }
      router.push(`/my-bookings?id=${encodeURIComponent(bookingId)}`);
    } else {
      router.push(`/explore/${activeSlug}/swimming-pool`);
    }
  };

  const activeRegion = useMemo(
    () => REGION_DINING.find((r) => r.slug === activeSlug) || REGION_DINING[0],
    [activeSlug]
  );

  const perGuestRate = mealPlan === "full" ? 1500 : mealPlan === "dinner" ? 950 : 550;
  const totalEstimate = perGuestRate * Math.max(1, guests);

  return (
    <div ref={rootRef} className="dining-root">
      <section className="dining-hero" style={{ backgroundColor: activeRegion.color }}>
        <header className="dining-header">
          <Link href="/about" className="dining-nav-link">
            About
          </Link>
          <Link href="/" className="dining-logo" aria-label="Homepage">
            <img src="/assets/main-logo.svg" alt="PROPVISTA" />
          </Link>
          <Link href="/contact" className="dining-nav-link">
            Contact
          </Link>
        </header>

        <div className="dining-hero-content">
          <div className="dining-eyebrow">Culinary &amp; Private Chef</div>
          <h1 className="dining-title">Taste of Gujarat</h1>
          <p className="dining-subtitle">
            Curated in-villa dining, authentic regional thalis, and private chef experiences tailored to every region of Gujarat.
          </p>

          <div className="dining-tabs">
            {REGION_DINING.map((r) => (
              <button
                key={r.slug}
                type="button"
                className={`dining-tab ${r.slug === activeSlug ? "is-active" : ""}`}
                onClick={() => setActiveSlug(r.slug)}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="dining-main">
        <section className="dining-showcase">
          <div className="dining-showcase-media">
            <img src={activeRegion.image} alt={activeRegion.headline} />
          </div>
          <div>
            <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#6b7280", marginBottom: "8px" }}>
              {activeRegion.name} Signature Cuisine
            </div>
            <h2 style={{ margin: "0 0 14px", fontSize: "32px", fontWeight: 500, color: activeRegion.color }}>
              {activeRegion.headline}
            </h2>
            <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#4b5563", margin: 0 }}>
              {activeRegion.description}
            </p>

            <div className="dining-dishes">
              {activeRegion.dishes.map((dish) => (
                <span key={dish} className="dining-dish-tag">
                  {dish}
                </span>
              ))}
            </div>

            <p style={{ fontSize: "13px", color: "#6b7280", margin: "0 0 22px" }}>
              ✓ {activeRegion.chefNote}
            </p>

            <Link
              href={activeRegion.explorePath}
              style={{
                display: "inline-block",
                padding: "13px 24px",
                backgroundColor: activeRegion.color,
                color: "#ffffff",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Explore {activeRegion.name} Villas →
            </Link>
          </div>
        </section>

        <section>
          <h2 style={{ margin: "0 0 24px", fontSize: "26px", fontWeight: 500, color: activeRegion.color }}>
            In-Villa Dining Experiences
          </h2>
          <div className="dining-exp-grid">
            {EXPERIENCES.map((exp) => (
              <div key={exp.title} className="dining-exp-card">
                <div>
                  <h3 style={{ margin: "0 0 10px", fontSize: "20px", fontWeight: 500, color: activeRegion.color }}>
                    {exp.title}
                  </h3>
                  <p style={{ margin: "0 0 20px", fontSize: "14px", lineHeight: 1.55, color: "#4b5563" }}>
                    {exp.desc}
                  </p>
                </div>
                <div style={{ fontSize: "18px", fontWeight: 600, color: activeRegion.color }}>
                  ₹{exp.price.toLocaleString("en-IN")} <span style={{ fontSize: "12.5px", fontWeight: 400, color: "#6b7280" }}>/ guest</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="dining-estimator">
          <h2 style={{ margin: "0 0 6px", fontSize: "24px", fontWeight: 500, color: activeRegion.color }}>
            Build Your Meal Plan
          </h2>
          <p style={{ margin: 0, fontSize: "14px", color: "#4b5563" }}>
            Estimate your in-villa dining cost for {activeRegion.name} before booking your stay.
          </p>

          <div className="dining-est-grid">
            <div className="dining-est-field">
              <label>Food Preference</label>
              <select value={diet} onChange={(e) => setDiet(e.target.value)}>
                <option value="Pure Veg">Pure Veg</option>
                <option value="Jain">Strict Jain</option>
                <option value="Kathiawadi / Regional">Authentic Regional</option>
                <option value="Multi-Cuisine">Multi-Cuisine</option>
              </select>
            </div>

            <div className="dining-est-field">
              <label>Meal Plan</label>
              <select
                value={mealPlan}
                onChange={(e) =>
                  setMealPlan(e.target.value as "breakfast" | "dinner" | "full" | "custom")
                }
              >
                <option value="full">Full Day (Breakfast, Lunch &amp; Dinner)</option>
                <option value="dinner">Evening BBQ &amp; Dinner Only</option>
                <option value="breakfast">Morning Breakfast Only</option>
                <option value="custom">Custom Meal Request</option>
              </select>
            </div>

            <div className="dining-est-field">
              <label>Number of Guests</label>
              <input
                type="number"
                min={1}
                max={50}
                value={guests}
                onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
              />
            </div>
          </div>

          {mealPlan === "custom" && (
            <div className="dining-est-field" style={{ marginBottom: "18px" }}>
              <label>Custom Dish / Menu Request</label>
              <input
                type="text"
                placeholder="e.g. Special Jain Dinner, Kids Pasta, Birthday Cake..."
                value={customMealNote}
                onChange={(e) => setCustomMealNote(e.target.value)}
              />
            </div>
          )}

          {/* Self-Cooking / Kitchen Saman List */}
          <div style={{ margin: "20px 0", padding: "18px", background: "#ffffff", border: "1px solid rgba(0,0,0,0.1)" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", fontWeight: 600, fontSize: "14.5px", color: activeRegion.color }}>
              <input
                type="checkbox"
                checked={selfCook}
                onChange={(e) => setSelfCook(e.target.checked)}
                style={{ width: "18px", height: "18px" }}
              />
              Want to cook yourself? (Order Kitchen Saman / Grocery List)
            </label>

            {selfCook && (
              <div style={{ marginTop: "14px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
                  {GROCERY_ITEMS.map((item) => {
                    const active = selectedGroceries.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleGrocery(item)}
                        style={{
                          padding: "7px 12px",
                          fontSize: "12.5px",
                          border: `1px solid ${active ? activeRegion.color : "rgba(0,0,0,0.15)"}`,
                          background: active ? activeRegion.color : "#ffffff",
                          color: active ? "#ffffff" : "#1f2937",
                          cursor: "pointer",
                        }}
                      >
                        {active ? "✓ " : "+ "}
                        {item}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  placeholder="Add any extra saman / grocery items (e.g. Paneer, Pasta, Fruits)..."
                  value={customGrocery}
                  onChange={(e) => setCustomGrocery(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid rgba(0,0,0,0.18)",
                    fontSize: "13.5px",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", paddingTop: "16px", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
            <div>
              <div style={{ fontSize: "12px", color: "#6b7280" }}>
                Estimated Dining Cost ({diet} • {guests} Guests)
              </div>
              <div style={{ fontSize: "24px", fontWeight: 600, color: activeRegion.color }}>
                ₹{totalEstimate.toLocaleString("en-IN")} <span style={{ fontSize: "13px", fontWeight: 400, color: "#6b7280" }}>/ day</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {bookingId && (
                <Link
                  href={`/my-bookings?id=${encodeURIComponent(bookingId)}`}
                  style={{
                    padding: "13px 22px",
                    border: `1px solid ${activeRegion.color}`,
                    color: activeRegion.color,
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  Skip Food →
                </Link>
              )}
              <button
                type="button"
                onClick={handleSaveDining}
                disabled={savingDining}
                style={{
                  padding: "13px 24px",
                  backgroundColor: activeRegion.color,
                  color: "#ffffff",
                  border: "none",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {savingDining
                  ? "Saving..."
                  : bookingId
                  ? "Save Food & View Booking →"
                  : "Book Stay With Dining →"}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
