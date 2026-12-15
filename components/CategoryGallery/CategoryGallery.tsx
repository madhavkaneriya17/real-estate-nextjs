"use client";

import React, { useEffect, useRef } from "react";
import "./CategoryGallery.css";
import { initProjectsSlider } from "./slider-controller";

export interface GallerySlide {
  src: string;
  alt?: string;
}

export interface CategoryGalleryProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  slides?: GallerySlide[];
}

export const DEFAULT_GALLERY_SLIDES: GallerySlide[] = [
  { src: "/assets/gujarat/saurashtra-diu-pool.jpg", alt: "Luxury beachfront villa interior" },
  { src: "/assets/gujarat/saurashtra-somnath-resort.jpg", alt: "Family enjoying coastal balcony" },
  { src: "/assets/gujarat/saurashtra-velavadar-lodge.jpg", alt: "Relaxing on seafront beach lounger" },
  { src: "/assets/gujarat/saurashtra-bhav-vilas-palace.jpg", alt: "Scenic seaside architecture" },
  { src: "/assets/gujarat/saurashtra-porbandar-palace.jpg", alt: "Sunlit ocean view terrace" },
  { src: "/assets/gujarat/saurashtra-somnath-coast.jpg", alt: "Private infinity pool overlooking bay" },
  { src: "/assets/gujarat/saurashtra-gir-forest.jpg", alt: "Coastal marina promenade" },
  { src: "/assets/gujarat/saurashtra-diu-pool.jpg", alt: "Modern waterfront living room" },
  { src: "/assets/gujarat/saurashtra-somnath-resort.jpg", alt: "Panoramic blue waters and coastline" },
  { src: "/assets/gujarat/saurashtra-velavadar-lodge.jpg", alt: "Sunset by coastal resort" },
  { src: "/assets/gujarat/saurashtra-bhav-vilas-palace.jpg", alt: "Luxury bedroom facing the sea" },
];

export const SERENE_GREENS_GALLERY_SLIDES: GallerySlide[] = [
  { src: "/assets/gujarat/south-saputara-resort.jpg", alt: "Resort villas and green landscapes" },
  { src: "/assets/gujarat/south-saputara-hills-1.jpg", alt: "Modern architecture surrounded by forest" },
  { src: "/assets/gujarat/south-saputara-hills-2.jpg", alt: "Golf resort fairways and clubhouse" },
  { src: "/assets/gujarat/south-kevadia-unity.jpg", alt: "Luxury terrace overlooking verdant hills" },
  { src: "/assets/gujarat/south-saputara-resort.jpg", alt: "Serene infinity pool immersed in nature" },
  { src: "/assets/gujarat/south-saputara-hills-1.jpg", alt: "Park promenade and garden pathways" },
  { src: "/assets/gujarat/south-saputara-hills-2.jpg", alt: "Sunlit living room with forest vistas" },
  { src: "/assets/gujarat/south-kevadia-unity.jpg", alt: "Private retreat in secluded greenery" },
  { src: "/assets/gujarat/south-saputara-resort.jpg", alt: "Championship golf course fairway" },
  { src: "/assets/gujarat/south-saputara-hills-1.jpg", alt: "Contemporary hillside residence" },
  { src: "/assets/gujarat/south-saputara-hills-2.jpg", alt: "Sunset glow across mountain ranges" },
  { src: "/assets/gujarat/south-kevadia-unity.jpg", alt: "Elegant outdoor lounge under tree canopy" },
  { src: "/assets/gujarat/south-saputara-resort.jpg", alt: "Panoramic green valley views" },
  { src: "/assets/gujarat/south-saputara-hills-1.jpg", alt: "Architectural villa among ancient pines" },
];

export const URBAN_LUXE_GALLERY_SLIDES: GallerySlide[] = [
  { src: "/assets/gujarat/central-cambay-resort-1.jpg", alt: "Modern urban high-rise residence" },
  { src: "/assets/gujarat/central-cambay-resort-2.jpg", alt: "City center luxury apartment interior" },
  { src: "/assets/gujarat/vadodara-laxmi-vilas-1.jpg", alt: "Vibrant downtown promenade and cafes" },
  { src: "/assets/gujarat/vadodara-laxmi-vilas-2.jpg", alt: "Elegant rooftop terrace with skyline views" },
  { src: "/assets/gujarat/central-ahmedabad-riverfront-1.jpg", alt: "Contemporary living room in the city" },
  { src: "/assets/gujarat/central-ahmedabad-riverfront-2.jpg", alt: "Architectural metropolitan development" },
  { src: "/assets/gujarat/central-cambay-resort-1.jpg", alt: "Historic stone architecture and cobblestone streets" },
  { src: "/assets/gujarat/central-cambay-resort-2.jpg", alt: "Sophisticated boutique residence" },
  { src: "/assets/gujarat/vadodara-laxmi-vilas-1.jpg", alt: "City lights and evening urban ambiance" },
  { src: "/assets/gujarat/vadodara-laxmi-vilas-2.jpg", alt: "Prime downtown lifestyle location" },
];

export const COASTAL_HAVEN_GALLERY_SLIDES: GallerySlide[] = [
  { src: "/assets/gujarat/saurashtra-diu-pool.jpg", alt: "Luxury beachfront villa interior" },
  { src: "/assets/gujarat/saurashtra-somnath-resort.jpg", alt: "Family enjoying coastal balcony" },
  { src: "/assets/gujarat/saurashtra-velavadar-lodge.jpg", alt: "Relaxing on seafront beach lounger" },
  { src: "/assets/gujarat/saurashtra-bhav-vilas-palace.jpg", alt: "Scenic seaside architecture" },
  { src: "/assets/gujarat/saurashtra-porbandar-palace.jpg", alt: "Sunlit ocean view terrace" },
  { src: "/assets/gujarat/saurashtra-somnath-coast.jpg", alt: "Private infinity pool overlooking bay" },
  { src: "/assets/gujarat/saurashtra-gir-forest.jpg", alt: "Coastal marina promenade" },
  { src: "/assets/gujarat/saurashtra-diu-pool.jpg", alt: "Modern waterfront living room" },
  { src: "/assets/gujarat/saurashtra-somnath-resort.jpg", alt: "Panoramic blue waters and coastline" },
  { src: "/assets/gujarat/saurashtra-velavadar-lodge.jpg", alt: "Sunset by coastal resort" },
  { src: "/assets/gujarat/saurashtra-bhav-vilas-palace.jpg", alt: "Luxury bedroom facing the sea" },
];

export const LIMITED_EDITION_GALLERY_SLIDES: GallerySlide[] = [
  { src: "/assets/gujarat/kutch-rann-resort.jpg", alt: "A unique-concept residence with distinctive architecture" },
  { src: "/assets/gujarat/kutch-white-rann-tents.jpg", alt: "An exclusive one-of-a-kind property interior" },
  { src: "/assets/gujarat/kutch-rann-utsav-1.jpg", alt: "A design-led home set in a rare location" },
  { src: "/assets/gujarat/kutch-rann-utsav-2.jpg", alt: "A singular architectural statement residence" },
  { src: "/assets/gujarat/kutch-vijay-vilas-palace.jpg", alt: "Iconic branded residences with panoramic views" },
  { src: "/assets/gujarat/north-balaram-palace.jpg", alt: "Sculptural luxury development interior" },
  { src: "/assets/gujarat/kutch-rann-resort.jpg", alt: "Landmark architectural silhouette at dusk" },
  { src: "/assets/gujarat/kutch-white-rann-tents.jpg", alt: "Refined materials and bespoke craftsmanship" },
  { src: "/assets/gujarat/kutch-rann-utsav-1.jpg", alt: "Exclusive cantilever terrace and private lounge" },
  { src: "/assets/gujarat/kutch-rann-utsav-2.jpg", alt: "Trophy penthouse residence overlooking the horizon" },
];

export default function CategoryGallery({
  id = "gallery",
  className = "",
  style,
  label = "Urban Luxe",
  title = (
    <>
      Invest Where
      <br />
      Tourism, Lifestyle
      <br />
      &amp; Growth Meet
    </>
  ),
  description = "Live steps from shopping, fine dining, business hubs, and cultural attractions, combining everyday convenience with the comfort of modern city living.",
  slides = DEFAULT_GALLERY_SLIDES,
}: CategoryGalleryProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cleanup = initProjectsSlider(containerRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, [slides]);

  return (
    <section
      ref={containerRef}
      className={`category-gallery ${className}`.trim()}
      id={id}
      style={style}
    >
      {/* === Category Gallery Intro Header START === */}
      <div className="category-gallery-intro">
        <span className="category-gallery-intro__line" aria-hidden="true" />
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {/* === Category Gallery Intro Header END === */}

      {/* === Projects Slider Carousel START === */}
      <div
        className="projects-slider"
        data-slider-label={label}
        aria-roledescription="carousel"
      >
        <div className="projects-slider-viewport">
          <div className="projects-slider-track">
            {slides.map((slide, index) => (
              <div className="projects-slider-item" key={index}>
                <img
                  src={slide.src}
                  alt={slide.alt || `Slide ${index + 1}`}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="projects-slider-nav">
          <button
            type="button"
            className="projects-slider-arrow projects-slider-prev"
            aria-label="Previous slide"
          >
            <svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="36"
                cy="36"
                r="35"
                transform="rotate(90 36 36)"
                stroke="#14121A"
                strokeWidth="1.67"
              />
              <path
                d="M35.5 42.7L28.4 35.6L35.5 28.5M29.4 35.6H43.8"
                stroke="#14121A"
                strokeWidth="2.37"
                strokeMiterlimit="10"
                strokeLinecap="square"
              />
            </svg>
          </button>
          <button
            type="button"
            className="projects-slider-arrow projects-slider-next"
            aria-label="Next slide"
          >
            <svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="36"
                cy="36"
                r="35"
                transform="rotate(-90 36 36)"
                stroke="#14121A"
                strokeWidth="1.67"
              />
              <path
                d="M36.5 29.3L43.6 36.4L36.5 43.5M42.6 36.4H28.2"
                stroke="#14121A"
                strokeWidth="2.37"
                strokeMiterlimit="10"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>
      </div>
      {/* === Projects Slider Carousel END === */}
    </section>
  );
}
