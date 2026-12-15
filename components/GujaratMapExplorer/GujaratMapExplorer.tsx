"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { RENTAL_PROPERTIES, REGION_META, TYPE_LABELS } from "@/data/rental-properties";
import { GUJARAT_DISTRICTS, GUJARAT_DISTRICTS_VIEWBOX } from "./gujarat-districts";
import "./GujaratMapExplorer.css";

interface RegionMapConfig {
  slug: string;
  name: string;
  tagline: string;
  cities: string;
  color: string;
  /** Bounding polygon on 144..656 x 144..656, clipped by exact Gujarat SVG */
  zonePath: string;
  image: string;
  route: string;
  pins: Array<{ x: number; y: number; label: string }>;
}

const GUJARAT_REGIONS: RegionMapConfig[] = [
  {
    slug: "limited-edition",
    name: "North Gujarat & Kutch",
    tagline: "White Rann desert resorts, royal heritage darbargadhs & Aravalli retreats.",
    cities: "Bhuj • Dhordo • Mandvi • Palanpur • Gandhinagar",
    color: "#2B2622",
    zonePath: "M 140,140 L 660,140 L 660,295 Q 520,285 430,305 Q 365,335 320,348 L 140,348 Z",
    image: "/assets/gujarat/kutch-rann-resort.jpg",
    route: "/limited-edition",
    pins: [
      { x: 245, y: 300, label: "Bhuj" },
      { x: 485, y: 235, label: "Palanpur" },
    ],
  },
  {
    slug: "coastal-haven",
    name: "Saurashtra",
    tagline: "Coastal infinity-pool villas, Gir orchard farmhouses & Arabian Sea sanctuaries.",
    cities: "Diu • Somnath • Dwarka • Sasan Gir • Rajkot",
    color: "#1E2B48",
    zonePath: "M 140,348 L 320,348 Q 395,342 430,355 Q 455,395 452,475 L 430,565 L 140,565 Z",
    image: "/assets/gujarat/saurashtra-diu-pool.jpg",
    route: "/coastal-haven",
    pins: [
      { x: 310, y: 405, label: "Rajkot" },
      { x: 295, y: 495, label: "Somnath / Diu" },
    ],
  },
  {
    slug: "urban-luxe",
    name: "Central Gujarat",
    tagline: "Designer pool villas, sky penthouses & heritage havelis in Ahmedabad & Vadodara.",
    cities: "Ahmedabad • Vadodara • Anand • Sanand",
    color: "#2D1C2D",
    zonePath: "M 320,348 Q 365,335 430,305 Q 520,285 660,295 L 660,415 Q 545,425 452,410 Q 455,395 430,355 Q 395,342 320,348 Z",
    image: "/assets/gujarat/central-cambay-resort-1.jpg",
    route: "/urban-luxe",
    pins: [
      { x: 470, y: 325, label: "Ahmedabad" },
      { x: 525, y: 385, label: "Vadodara" },
    ],
  },
  {
    slug: "serene-greens",
    name: "South Gujarat",
    tagline: "Lush mango-orchard farmhouses, Dumas pool villas & Saputara misty hill retreats.",
    cities: "Surat • Saputara • Valsad • Daman • Dang",
    color: "#36614D",
    zonePath: "M 452,410 Q 545,425 660,415 L 660,660 L 452,660 Z",
    image: "/assets/gujarat/south-saputara-resort.jpg",
    route: "/serene-greens",
    pins: [
      { x: 505, y: 480, label: "Surat" },
      { x: 560, y: 540, label: "Saputara" },
    ],
  },
];

const REGION_CENTER_PIN: Record<string, { cx: number; cy: number }> = {
  "limited-edition": { cx: 452, cy: 265 },
  "coastal-haven": { cx: 333, cy: 495 },
  "urban-luxe": { cx: 597, cy: 405 },
  "serene-greens": { cx: 620, cy: 610 },
};

export default function GujaratMapExplorer() {
  const [activeSlug, setActiveSlug] = useState<string>("coastal-haven");
  const [pinPos, setPinPos] = useState<{ cx: number; cy: number }>(
    REGION_CENTER_PIN["coastal-haven"]
  );

  const selectRegion = (slug: string, customPos?: { cx: number; cy: number }) => {
    setActiveSlug(slug);
    setPinPos(customPos || REGION_CENTER_PIN[slug] || REGION_CENTER_PIN["coastal-haven"]);
  };

  const activeRegion = useMemo(
    () => GUJARAT_REGIONS.find((r) => r.slug === activeSlug) || GUJARAT_REGIONS[1],
    [activeSlug]
  );

  const regionStats = useMemo(() => {
    const props = RENTAL_PROPERTIES.filter((p) => p.regionSlug === activeRegion.slug);
    const minPrice = props.length
      ? Math.min(...props.map((p) => p.pricePerDay))
      : 12500;
    return {
      count: props.length,
      minPrice,
    };
  }, [activeRegion.slug]);

  return (
    <div
      className="gmap-root"
      style={
        {
          backgroundColor: activeRegion.color,
          "--region-color": activeRegion.color,
        } as React.CSSProperties
      }
    >
      <header className="gmap-header">
        <Link href="/about" className="gmap-nav-link">
          About
        </Link>
        <Link href="/" className="gmap-logo" aria-label="Homepage">
          <img src="/assets/main-logo.svg" alt="PROPVISTA" />
        </Link>
        <Link href="/contact" className="gmap-nav-link">
          Contact
        </Link>
      </header>

      <main className="gmap-container">
        <div className="gmap-intro">
          <div className="gmap-eyebrow">Interactive Gujarat Explorer</div>
          <h1 className="gmap-title">Discover Stays Across Gujarat</h1>
        </div>

        <div className="gmap-grid">
          <div className="gmap-svg-wrap">
            <svg
              viewBox={GUJARAT_DISTRICTS_VIEWBOX}
              className="gmap-svg"
              role="img"
              aria-label="Interactive District Map of Gujarat"
            >
              {GUJARAT_DISTRICTS.map((dist) => {
                const region =
                  GUJARAT_REGIONS.find((r) => r.slug === dist.regionSlug) ||
                  GUJARAT_REGIONS[1];
                const isActive = dist.regionSlug === activeSlug;
                return (
                  <path
                    key={dist.id}
                    d={dist.d}
                    fill={isActive ? region.color : "rgba(255,255,255,0.08)"}
                    fillOpacity={isActive ? 0.85 : 1}
                    stroke={isActive ? "#ffffff" : "rgba(255,255,255,0.28)"}
                    strokeWidth={isActive ? 1.6 : 0.9}
                    style={{
                      cursor: "pointer",
                      transition: "fill 0.2s ease, fill-opacity 0.2s ease, stroke 0.2s ease",
                    }}
                    onClick={(e) => {
                      const bbox = e.currentTarget.getBBox();
                      selectRegion(dist.regionSlug, {
                        cx: Math.round(bbox.x + bbox.width / 2),
                        cy: Math.round(bbox.y + bbox.height / 2),
                      });
                    }}
                  />
                );
              })}

              {/* Pixel-perfect Location Pin Icon on clicked district / region center */}
              <g
                transform={`translate(${pinPos.cx}, ${pinPos.cy})`}
                pointerEvents="none"
                style={{ transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" }}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="16"
                  fill="rgba(255,255,255,0.3)"
                  className="gmap-pin-pulse"
                />
                <circle cx="0" cy="0" r="4" fill="#ffffff" />
                <path
                  d="M0,-44 C-9.5,-44 -17,-36.5 -17,-27 C-17,-14 0,0 0,0 C0,0 17,-14 17,-27 C17,-36.5 9.5,-44 0,-44 Z"
                  fill="#ffffff"
                  stroke={activeRegion.color}
                  strokeWidth="2.5"
                />
                <circle cx="0" cy="-27" r="5.5" fill={activeRegion.color} />
              </g>
            </svg>

            <div className="gmap-region-pills">
              {GUJARAT_REGIONS.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  className={`gmap-pill ${r.slug === activeSlug ? "is-active" : ""}`}
                  onClick={() => selectRegion(r.slug)}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>

          <div className="gmap-preview-card">
            <div className="gmap-preview-media">
              <img src={activeRegion.image} alt={activeRegion.name} />
              <div className="gmap-preview-badge">
                {regionStats.count} Curated Properties
              </div>
            </div>

            <div className="gmap-preview-body">
              <div
                style={{
                  fontSize: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: REGION_META[activeRegion.slug]?.muted || "#6b7280",
                  marginBottom: "6px",
                }}
              >
                {activeRegion.cities}
              </div>
              <h2
                className="gmap-preview-name"
                style={{ color: activeRegion.color }}
              >
                {activeRegion.name}
              </h2>
              <p className="gmap-preview-desc">{activeRegion.tagline}</p>

              <div className="gmap-stats-row">
                <div>
                  <div className="gmap-stat-label">Available Options</div>
                  <div className="gmap-stat-val" style={{ color: activeRegion.color }}>
                    {regionStats.count} Stays
                  </div>
                </div>
                <div>
                  <div className="gmap-stat-label">Starting From</div>
                  <div className="gmap-stat-val" style={{ color: activeRegion.color }}>
                    ₹{regionStats.minPrice.toLocaleString("en-IN")}/day
                  </div>
                </div>
              </div>

              <div className="gmap-stay-types">
                <div className="gmap-stay-types-label">Quick Jump by Stay Type</div>
                <div className="gmap-stay-pills">
                  {Object.entries(TYPE_LABELS).map(([typeSlug, label]) => (
                    <Link
                      key={typeSlug}
                      href={`/explore/${activeRegion.slug}/${typeSlug}`}
                      className="gmap-stay-pill"
                    >
                      {label} →
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href={activeRegion.route}
                className="gmap-explore-btn"
                style={{ backgroundColor: activeRegion.color }}
              >
                Explore {activeRegion.name} →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
