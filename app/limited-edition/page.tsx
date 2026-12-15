"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./limited-edition.css";
import CategoryGallery, {
  LIMITED_EDITION_GALLERY_SLIDES,
} from "@/components/CategoryGallery";
import WhyInvestSection, {
  WhyInvestItem,
  WhyInvestQuote,
} from "@/components/WhyInvestSection";
import NavigationMenu from "@/components/NavigationMenu";
import { useCategoryContent, useSiteContent } from "@/lib/use-site-content";
import {
  initHeroParallax,
  initBackgroundParallax,
  initSelectionCardsReveal,
  initNextCategoryScrollRedirect,
} from "./limited-edition-scripts";
import { initReferenceEditorialAnimations } from "@/lib/reference-animations";
import { useInteractions } from "@/lib/interactions";

// =========================================================================
// WHY INVEST SECTION: ASSETS & CONTENT (Page-Specific for Limited Edition)
// =========================================================================
const WHY_INVEST_ITEMS: WhyInvestItem[] = [
  {
    imageSrc: "/assets/gujarat/kutch-rann-resort.jpg",
    imageAlt: "Iconic architectural trophy estate",
    title: (
      <>
        Collectible
        <br />
        Asset
      </>
    ),
    text: "Unique concept properties command exponential valuation premiums as timeless trophies in a global wealth portfolio.",
    reverse: false,
  },
  {      
    imageSrc: "/assets/gujarat/kutch-white-rann-tents.jpg",
    imageAlt: "Branded residences commanding global price premiums",
    title: (
      <>
        Brand
        <br />
        Premium
      </>
    ),
    text: "Branded residences command average price premiums of 25% to 35% over comparable non-branded luxury properties, setting a benchmark for global prestige and sustained capital growth.",
    reverse: true,
  },
  {
    imageSrc: "/assets/gujarat/kutch-vijay-vilas-palace.jpg",
    imageAlt: "Elevated lifestyle with bespoke services and haute craftsmanship",
    title: (
      <>
        Elevated
        <br />
        Lifestyle
      </>
    ),
    text: "Every nuance, from private concierge and bespoke residential management to five-star hospitality services, is crafted to deliver an unprecedented luxury living standard.",
    reverse: false,
  },
  {
    imageSrc: "/assets/gujarat/kutch-rann-utsav-1.jpg",
    imageAlt: "Iconic architectural landmark shaping city skyline",
    title: (
      <>
        Iconic
        <br />
        Architecture
      </>
    ),
    text: "World-renowned master architects create sculptural landmark towers that become international destinations, ensuring generational wealth and global prestige.",
    reverse: true,
  },
  {
    imageSrc: "/assets/gujarat/north-balaram-palace.jpg",
    imageAlt: "Unmatched trophy asset exclusivity",
    title: (
      <>
        Trophy
        <br />
        Scarcity
      </>
    ),
    text: "Strictly limited in supply, one-of-a-kind concept residences represent the pinnacle of collectable real estate, attracting the world's most discerning ultra-high-net-worth buyers.",
    reverse: false,
  },
];

const WHY_INVEST_QUOTE: WhyInvestQuote = {
  text: "Landmark buildings don't just shape skylines — they shape long-term real estate value. Branded residences represent the ultimate fusion of hospitality, prestige, and tangible capital preservation.",
  name: "Knight Frank",
  source: "/ Global Branded Residences Report / 2025 Edition",
};

export default function LimitedEditionPage() {
  const router = useRouter();
  const { content } = useSiteContent();
  const { category, isLoading: isCategoryLoading } = useCategoryContent("limited-edition");
  const {
    isSelectionOpen,
    setIsSelectionOpen,
    isDockActive,
    isOpeningFromDock,
    dockScrollY,
    pageHeight,
    toggleSelection,
    closeSelection,
    isMenuOpen,
    setIsMenuOpen,
  } = useInteractions({ enableWheelDock: false });

  const handleSelectionCardClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    if (targetPath === "/limited-edition") {
      e.preventDefault();
      closeSelection();
      return;
    }
    if (typeof window !== "undefined") {
      sessionStorage.setItem("expand_from_dock", "true");
    }
  };

  const [isZoomed, setIsZoomed] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cleanup = initHeroParallax({
      heroTrackRef,
      visualRef,
      headerRef,
      marqueeRef,
      contentRef,
      scrollHintRef,
      containerRef,
      setIsZoomed,
    });
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  useEffect(() => {
    if (!isDockActive) {
      requestAnimationFrame(() => {
        if (typeof window !== "undefined") {
          import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
            ScrollTrigger.refresh();
          });
        }
      });
    }
  }, [isDockActive]);

  useEffect(() => {
    if (!containerRef.current) return;
    const cleanup = initBackgroundParallax(containerRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  useEffect(() => {
    if (isCategoryLoading || !containerRef.current) return;
    return initReferenceEditorialAnimations(containerRef.current);
  }, [isCategoryLoading]);

  useEffect(() => {
    if (isOpeningFromDock) return;
    initSelectionCardsReveal(isSelectionOpen);
  }, [isSelectionOpen, isOpeningFromDock]);

  useEffect(() => {
    const cleanup = initNextCategoryScrollRedirect({
      sectionSelector: ".move-next-category",
      indicatorSelector: ".next-category-scroll-indicator",
      targetUrl: "/coastal-haven",
      onRedirect: () => {
        router.push("/coastal-haven");
      },
    });
    return () => {
      if (cleanup) cleanup();
    };
  }, [router]);

  useEffect(() => {
    const checkCtaNear = () => {
      const ctaEl = ctaRef.current || document.querySelector<HTMLElement>(".cta-main");
      if (!ctaEl) return;
      const rect = ctaEl.getBoundingClientRect();

      const isNear = rect.top <= window.innerHeight + 100;
      setIsCtaVisible((prev) => (prev !== isNear ? isNear : prev));
    };

    window.addEventListener("scroll", checkCtaNear, { passive: true });
    window.addEventListener("resize", checkCtaNear, { passive: true });
    checkCtaNear();

    let observer: IntersectionObserver | null = null;
    const ctaEl = ctaRef.current || document.querySelector<HTMLElement>(".cta-main");
    if (ctaEl && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const isNear = entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 100;
          setIsCtaVisible((prev) => (prev !== isNear ? isNear : prev));
        },
        {
          rootMargin: "0px 0px 100px 0px",
        }
      );
      observer.observe(ctaEl);
    }

    return () => {
      window.removeEventListener("scroll", checkCtaNear);
      window.removeEventListener("resize", checkCtaNear);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="about-viewport-root limited-edition-page"
      style={{
        ["--about-bg" as string]: "#1C181D",
        ["--about-text" as string]: "#FFFFFF",
        ["--category-color" as string]: "#1C181D",
        ["--category-color-muted" as string]: "#6B626C",
        ["--gallery-bg" as string]: "#FFFFFF",
        ["--gallery-text" as string]: "#1C181D",
        ["--gallery-subtext" as string]: "#6B626C",
        ...(isDockActive ? { minHeight: `${pageHeight}px` } : {}),
      }}
    >
      {/* === Selection Overlay START === */}
      <section
        className={`selection-container ${isSelectionOpen || isOpeningFromDock ? "visible" : ""}`}
        aria-label="Our selection"
      >
        <div className="selection-cards-grid">
          {content.selectionCards.map((card) => (
            <Link
              key={card.id}
              href={`${card.path}?from=dock`}
              className="selection-card"
              data-category={card.id}
              onClick={(e) => handleSelectionCardClick(e, card.path)}
            >
              <div className="selection-card__panel">
                <img
                  className="selection-card__symbol"
                  src={card.symbol || "/assets/small_logo.png"}
                  alt=""
                  aria-hidden="true"
                />
                <span className="selection-card__title">{card.title}</span>
                <span className="selection-card__desc">{card.desc}</span>
              </div>
              <div className="selection-card__cover">
                <img
                  src={card.cover}
                  alt={card.title}
                  loading="lazy"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* === Selection Overlay END === */}

      {/* === Main Page Stage START === */}
      <main
        className={`about-page-wrapper ${isZoomed ? "is-zoomed" : ""} ${isDockActive ? "is-dock-active" : ""} ${isSelectionOpen || isOpeningFromDock ? "is-docked" : ""}`}
        style={
          {
            "--about-bg": "#1C181D",
            "--about-text": "#FFFFFF",
          } as React.CSSProperties
        }
        onClick={() => {
          if (isSelectionOpen || isOpeningFromDock) closeSelection();
        }}
      >
        <div
          className="about-page-scroll-content"
          style={
            isDockActive
              ? {
                transform: `translateY(-${dockScrollY}px)`,
              }
              : undefined
          }
        >
          {/* === Hero Section (GSAP ScrollTrigger Track) START === */}
          <div ref={heroTrackRef} className="about-hero-track">
            <div className="hero-sticky-stage">
              {/* === Header START === */}
              <header ref={headerRef} className="about-header">
                <Link href="/about" className="about-nav-link">
                  About
                </Link>

                <div className="about-logo">
                  <Link href="/" aria-label="Homepage">
                    <img
                      src="/assets/main-logo.svg"
                      alt="PROPVISTA"
                    />
                  </Link>
                </div>

                <Link href="/contact" className="about-nav-link">
                  Contact
                </Link>
              </header>
              {/* === Header END === */}

              {/* === Hero Marquee START === */}
              <div
                ref={marqueeRef}
                className="about-marquee-container"
                aria-hidden="true"
              >
                <div className="about-marquee-track">
                  {(category?.hero?.marquee || [
                    "Limited Edition",
                    "Rare Gems",
                    "Limited Edition",
                    "Iconic Landmarks",
                  ]).map((item, idx) => (
                    <span key={idx} className="about-marquee-item">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              {/* === Hero Marquee END === */}

              {/* === Hero Center Visual START === */}
              <div ref={visualRef} className="about-visual-wrapper">
                <img
                  src={category?.hero?.visual || "/assets/gujarat/kutch-rann-resort.jpg"}
                  alt={category?.hero?.visualAlt || "Limited Edition Iconic Landmark Architecture"}
                  fetchPriority="high"
                  decoding="sync"
                />
              </div>
              {/* === Hero Center Visual END === */}

              {/* === Hero Content START === */}
              <div ref={contentRef} className="about-content">
                <h1 className="about-tagline">
                  {category?.hero?.tagline || "Branded Residences, Landmark Buildings & One-of-a-Kind Architectural Masterpieces"}
                </h1>
                <div className="about-price-badge">{category?.hero?.priceBadge || "STARTING FROM 350,000€"}</div>
              </div>
              {/* === Hero Content END === */}
            </div>
          </div>
          {/* === Hero Section (GSAP ScrollTrigger Track) END === */}

          {/* === Category Gallery Section START === */}
          <CategoryGallery
            label={category?.gallery?.label || "Limited Edition"}
            slides={category?.gallery?.slides?.length ? category.gallery.slides : LIMITED_EDITION_GALLERY_SLIDES}
            title={
              category?.gallery?.title ? (
                <span>{category.gallery.title}</span>
              ) : (
                <>
                  Invest Where
                  <br />
                  Prestige, Architecture
                  <br />
                  &amp; Exclusivity Meet
                </>
              )
            }
            description={
              category?.gallery?.description ||
              "Every now and then, we discover a project that transcends real estate. Extraordinary architectural design, an unrepeatable landmark location, and unmatched international value — defining a true Rare Gem."
            }
          />
          {/* === Category Gallery Section END === */}

          {/* === Page Blog / Quote Section START === */}
          <section className="page-blog" aria-hidden="true">
            <div className="marq-wrapper">
              <div className="marq-track">
                {(category?.secondMarquee || category?.hero?.marquee || [
                  "Limited Edition",
                  "Landmark Living",
                  "Limited Edition",
                  "Rare Gems",
                ]).map((item, idx) => (
                  <span key={idx} className="marq-text">
                    {item}
                  </span>
                ))}
              </div>
              <div className="marq-track" aria-hidden="true">
                {(category?.secondMarquee || category?.hero?.marquee || [
                  "Limited Edition",
                  "Landmark Living",
                  "Limited Edition",
                  "Rare Gems",
                ]).map((item, idx) => (
                  <span key={idx} className="marq-text">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="page-blog-bottom">
              <figure className="blog-img">
                <img
                  src={category?.whyInvestQuote?.image || "/assets/gujarat/kutch-white-rann-tents.jpg"}
                  alt={category?.whyInvestQuote?.imageAlt || category?.name || "Limited Edition Landmark"}
                />
              </figure>

              <h2>
                “{category?.whyInvestQuote?.text || "Landmark buildings don’t just shape skylines – they shape long-term real estate value."}”
              </h2>

              <div className="blog-bottom-line">
                <p className="blog-bottom-line-1">{category?.whyInvestQuote?.name || "Knight Frank"}</p>
                <p className="blog-bottom-line-2">{category?.whyInvestQuote?.source || "/ Global Branded Residences Report / 2025"}</p>
              </div>
            </div>
          </section>
          {/* === Page Blog / Quote Section END === */}

          {/* === Background Parallax Section (1) START === */}
          <section className="background-image-parallax category-parallax">
            <div className="background-image-parallax-inner category-parallax__viewport">
              <img src="/assets/gujarat/kutch-vijay-vilas-palace.jpg" alt="Sculptural architectural landmark residence" />
            </div>
          </section>
          {/* === Background Parallax Section (1) END === */}

          {/* === Why Invest Section START === */}
          <WhyInvestSection
            items={
              category?.whyInvestItems && category.whyInvestItems.length >= WHY_INVEST_ITEMS.length
                ? category.whyInvestItems.map((item) => ({
                    imageSrc: item.imageSrc,
                    imageAlt: item.imageAlt || item.title,
                    title: item.title,
                    text: item.text,
                    reverse: item.reverse,
                    href: (item as { href?: string }).href,
                  }))
                : WHY_INVEST_ITEMS
            }
            quote={
              category?.whyInvestQuote?.text
                ? {
                    text: category.whyInvestQuote.text,
                    name: category.whyInvestQuote.name,
                    source: category.whyInvestQuote.source,
                  }
                : WHY_INVEST_QUOTE
            }
          />
          {/* === Why Invest Section END === */}

          {/* === Background Parallax Section (2) START === */}
          <section className="background-image-parallax category-parallax">
            <div className="background-image-parallax-inner category-parallax__viewport">
              <img src="/assets/gujarat/kutch-rann-utsav-2.jpg" alt="One-of-a-kind design-led living" />
            </div>
          </section>
          {/* === Background Parallax Section (2) END === */}

          {/* === CTA Section START === */}
          <section ref={ctaRef} className="cta-main">
            <div className="cta-inner">
              <span className="cta-street-line"></span>
              <h2>
                <div className="cta-text">{category?.cta?.titleLine1 || "Acquire A Rare Gem"}</div>
                <div className="cta-text">{category?.cta?.titleLine2 || "Limited Edition"}</div>
              </h2>
              <h4 className="cta-link">
                <a href={category?.cta?.buttonLink || "/contact"}>
                  {category?.cta?.buttonText || "Speak With Us"}
                  <img src="/assets/arrow.svg" alt="" />
                </a>
              </h4>
            </div>
          </section>
          {/* === CTA Section END === */}

          {/* === Next Category Section START === */}
          <section className="move-next-category">
            <div
              className="next-category-scroll-indicator"
              role="button"
              tabIndex={0}
              aria-label="Scroll to next category"
            >
              <svg className="next-category-scroll-svg" viewBox="0 0 100 100">
                <circle className="next-category-scroll-track" cx="50" cy="50" r="46" />
                <circle className="next-category-scroll-bar" cx="50" cy="50" r="46" />
              </svg>
              <span className="next-category-scroll-label">Scroll</span>
            </div>

            <Link
              href="/coastal-haven"
              className="move-next-category-link"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <div className="move-next-category-image">
                <div className="move-next-category-image-wrapper">
                  <img
                    src="/assets/gujarat/saurashtra-diu-pool.jpg"
                    alt="Coastal Haven"
                  />
                  <div className="move-next-category-overlay" />
                </div>
              </div>

              <div className="move-next-category-content">
                <span className="move-next-category-badge">Next</span>
                <h2 className="move-next-category-title">Coastal Haven</h2>
                <p className="move-next-category-subtitle">
                  Coastal, Marina &amp; Seafront properties
                </p>
              </div>
            </Link>
          </section>
          {/* === Next Category Section END === */}
        </div>
      </main>
      {/* === Main Page Stage END === */}

      {/* === Fixed Footer Actions START === */}
      <footer className="about-fixed-footer">
        <span
          ref={scrollHintRef}
          className="about-scroll-hint"
          style={{ opacity: isSelectionOpen ? 0 : undefined }}
        >
          (Scroll)
        </span>

        <div className={`about-footer-actions ${isCtaVisible && !isSelectionOpen ? "is-hidden" : ""}`}>
          <button
            type="button"
            className={`about-selection-btn ${isZoomed || isSelectionOpen ? "is-zoomed" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleSelection();
            }}
            aria-label="Toggle Our Selection"
          >
            <span>{isSelectionOpen ? "Close Selection" : "Our Selection"}</span>
            <svg viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <rect width="4" height="4" fill="currentColor" />
              <rect x="9" width="4" height="4" fill="currentColor" />
              <rect y="9" width="4" height="4" fill="currentColor" />
              <rect x="9" y="9" width="4" height="4" fill="currentColor" />
            </svg>
          </button>

          <button
            type="button"
            className={`about-menu-toggle-btn ${isZoomed || isSelectionOpen ? "is-zoomed" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setIsMenuOpen(true);
            }}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              width="23"
              height="12"
              viewBox="0 0 23 12"
              fill="none"
              aria-hidden="true"
            >
              <rect className="menu-btn-line-top" width="23" height="3" fill="currentColor" />
              <rect className="menu-btn-line-bottom" y="9" width="10" height="3" fill="currentColor" />
            </svg>
          </button>
        </div>
      </footer>
      {/* === Fixed Footer Actions END === */}

      {/* === Navigation Menu Drawer === */}
      <NavigationMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        showFloatingButton={false}
        theme="light"
        panelBg="#1C181D"
        textColor="#FFFFFF"
      />
    </div>
  );
}
