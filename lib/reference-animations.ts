"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/**
 * Elements that already have dedicated animations (parallax, marquee, carousel,
 * hover slideshow, hero zoom/flight, map explorer) and must NEVER receive a
 * second overlapping animation.
 */
const ALREADY_ANIMATED_ANCESTORS = [
  ".marquee",
  ".marq-wrapper",
  ".about-marquee-container",
  ".about-realevate-marquee-track",
  ".about-visual-wrapper",
  ".hero-visual-wrapper",
  ".background-image-parallax",
  ".category-parallax",
  ".why-invest-image",
  ".category-values__figure",
  ".projects-slider",
  ".move-next-category",
  ".explore-card-media",
  ".gujarat-map-section",
  ".site-preloader",
].join(", ");

const EDITORIAL_TEXT_SELECTORS = [
  ".category-gallery-intro h2",
  ".category-gallery-intro p",
  ".page-blog-bottom h2",
  ".blog-bottom-line p",
  ".category-quote__text",
  ".category-quote__attrib p",
  ".why-invest-content-title",
  ".why-invest-content-text",
  ".category-values__stat",
  ".category-values__desc",
  ".about-page__pillar-index",
  ".why-invest-bottom-content h2",
  ".why-invest-bottom-content-attrib p",
  ".category-pull-quote__text",
  ".category-pull-quote__attrib p",
  ".cta-main h2 .cta-text",
  ".about-cta-title",
  ".about-intro__label",
  ".about-page-label",
  ".about-intro-headline",
  ".about-intro__title",
  ".dining-hero-content .dining-eyebrow",
  ".dining-hero-content .dining-title",
  ".dining-hero-content .dining-subtitle",
  ".dining-showcase h2",
  ".explore-hero-content .explore-title",
  ".explore-hero-content .explore-subtitle",
].join(", ");

const VERTICAL_LINE_SELECTORS = [
  ".category-gallery-intro__line",
  ".cta-street-line",
  ".about-cta-line",
].join(", ");

// Only un-animated square/editorial figures (excludes parallax/slider/hero images)
const UNANIMATED_FIGURE_SELECTORS = [
  ".blog-img",
  ".category-quote__figure",
  ".dining-showcase-media",
].join(", ");

const CTA_LINK_SELECTORS = [
  ".cta-main .cta-link",
  ".about-cta-link-wrap",
].join(", ");

const CARD_REVEAL_SELECTORS = [
  ".dining-exp-card",
  ".dining-estimator",
  ".explore-card",
].join(", ");

function isSafeToAnimate(el: Element): boolean {
  if (!(el instanceof HTMLElement)) return false;
  if (el.closest(ALREADY_ANIMATED_ANCESTORS)) return false;
  if (el.dataset.refAnimApplied === "true") return false;
  return true;
}

function isHeroFlightIncoming(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as Window & {
    __categoryFlightPending?: boolean;
    __categoryFlightRunning?: boolean;
  };
  return (
    w.__categoryFlightPending === true ||
    w.__categoryFlightRunning === true ||
    sessionStorage.getItem("category_flight_pending") === "true"
  );
}

/**
 * Applies Realevate's signature editorial animations (`SplitText` line-by-line
 * masked reveals, vertical hairline draw, un-animated quote figure clip reveal,
 * and CTA entrance) strictly to elements that do not already have animations.
 */
export function initReferenceEditorialAnimations(
  container?: HTMLElement | null
): () => void {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const root: HTMLElement | Document = container || document;
  let isDisposed = false;
  let rafId = 0;
  let ctx: gsap.Context | null = null;
  const activeSplits: SplitText[] = [];
  const animatedEls: HTMLElement[] = [];

  const runSetup = () => {
    if (isDisposed) return;

    ctx = gsap.context(() => {
      // 1. Hero Tagline gentle masked rise on normal load (skipped during flight transition)
      const taglines = Array.from(
        root.querySelectorAll<HTMLElement>(".about-tagline")
      ).filter(isSafeToAnimate);

      if (!isHeroFlightIncoming() && taglines.length) {
        taglines.forEach((el) => {
          el.dataset.refAnimApplied = "true";
          animatedEls.push(el);
          gsap.fromTo(
            el,
            { y: 22, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(-10% 0% -10% 0%)",
              duration: 0.85,
              delay: 0.25,
              ease: "power3.out",
              clearProps: "transform,opacity,clipPath",
            }
          );
        });
      }

      // 2. Vertical Hairline Dividers (draw top-to-bottom on scroll)
      Array.from(root.querySelectorAll<HTMLElement>(VERTICAL_LINE_SELECTORS))
        .filter(isSafeToAnimate)
        .forEach((line) => {
          line.dataset.refAnimApplied = "true";
          animatedEls.push(line);
          gsap.fromTo(
            line,
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: line,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

      // 3. Signature Realevate SplitText Line-by-Line Mask Reveals (`ge` timing)
      Array.from(root.querySelectorAll<HTMLElement>(EDITORIAL_TEXT_SELECTORS))
        .filter((el) => isSafeToAnimate(el) && el.textContent?.trim())
        .forEach((el) => {
          el.dataset.refAnimApplied = "true";
          animatedEls.push(el);

          const isImmediateHero = Boolean(
            el.closest(".dining-hero-content, .explore-hero-content")
          );

          const split = new SplitText(el, {
            type: "lines",
            linesClass: "split-line",
          });
          if (!split.lines.length) {
            split.revert();
            return;
          }
          activeSplits.push(split);

          gsap.set(split.lines, {
            yPercent: 100,
            skewY: -1,
            clipPath: "inset(0% 0% 100% 0%)",
            opacity: 1,
          });

          const tweenVars: gsap.TweenVars = {
            yPercent: 0,
            skewY: 0,
            clipPath: "inset(-40% 0% -28% 0%)",
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.09,
            onComplete: () => {
              try {
                split.revert();
              } catch {
                // Element already unmounted
              }
            },
          };

          if (isImmediateHero) {
            tweenVars.delay = 0.08;
          } else {
            tweenVars.scrollTrigger = {
              trigger: el,
              start: "top 90%",
              once: true,
              invalidateOnRefresh: false,
            };
          }

          gsap.to(split.lines, tweenVars);
        });

      // 4. Un-animated Editorial Figures ONLY (e.g. .blog-img, .category-quote__figure)
      Array.from(root.querySelectorAll<HTMLElement>(UNANIMATED_FIGURE_SELECTORS))
        .filter(isSafeToAnimate)
        .forEach((figure) => {
          figure.dataset.refAnimApplied = "true";
          animatedEls.push(figure);

          const img = figure.querySelector("img");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: figure,
              start: "top 88%",
              once: true,
            },
          });

          tl.fromTo(
            figure,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.95,
              ease: "power3.out",
              clearProps: "clipPath",
            },
            0
          );

          if (img) {
            tl.fromTo(
              img,
              { scale: 1.16, transformOrigin: "center center" },
              {
                scale: 1,
                duration: 1.05,
                ease: "power3.out",
                clearProps: "transform",
              },
              0
            );
          }
        });

      // 5. CTA Link Entrance (`h4.cta-link`, `.about-cta-link-wrap`)
      Array.from(root.querySelectorAll<HTMLElement>(CTA_LINK_SELECTORS))
        .filter(isSafeToAnimate)
        .forEach((linkWrap) => {
          linkWrap.dataset.refAnimApplied = "true";
          animatedEls.push(linkWrap);
          gsap.fromTo(
            linkWrap,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: 0.16,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: linkWrap,
                start: "top 92%",
                once: true,
              },
            }
          );
        });

      // 6. Dining & Explore Cards (staggered entrance without touching inner media hover)
      const cardEls = Array.from(
        root.querySelectorAll<HTMLElement>(CARD_REVEAL_SELECTORS)
      ).filter(isSafeToAnimate);

      cardEls.forEach((card, idx) => {
        card.dataset.refAnimApplied = "true";
        animatedEls.push(card);
        gsap.fromTo(
          card,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: (idx % 3) * 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }, root);
  };

  const scheduleRun = () => {
    rafId = requestAnimationFrame(() => {
      if (!isDisposed) runSetup();
    });
  };

  if (document.fonts?.ready) {
    document.fonts.ready.then(scheduleRun).catch(scheduleRun);
  } else {
    scheduleRun();
  }

  return () => {
    isDisposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    activeSplits.forEach((s) => {
      try {
        s.revert();
      } catch {
        // Ignore if node already removed
      }
    });
    animatedEls.forEach((el) => {
      delete el.dataset.refAnimApplied;
    });
    ctx?.revert();
  };
}
