"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import "./ScrollDragCursor.css";

const SHOWCASE_PATHS = new Set([
  "/",
  "/coastal-haven",
  "/serene-greens",
  "/urban-luxe",
  "/limited-edition",
  "/about",
]);

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, label, [role="button"], .projects-slider-viewport, .move-next-category, .selection-container.visible';

export default function ScrollDragCursor() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);

  const isEnabled = SHOWCASE_PATHS.has(pathname);

  useEffect(() => {
    if (!isEnabled || typeof window === "undefined") return;
    const el = cursorRef.current;
    if (!el) return;

    let mouseX = -150;
    let mouseY = -150;
    let curX = -150;
    let curY = -150;
    let isPointerDown = false;
    let isDragging = false;
    let dragStartY = 0;
    let dragStartScroll = 0;
    let rafId = 0;

    const setPos = (x: number, y: number) => {
      el.style.setProperty("--cx", `${x}px`);
      el.style.setProperty("--cy", `${y}px`);
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.25;
      curY += (mouseY - curY) * 0.25;
      setPos(curX, curY);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const hideCursor = () => {
      isPointerDown = false;
      isDragging = false;
      el.classList.remove("is-visible", "is-dragging");
      document.body.style.cursor = "";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown) return;
      mouseX = e.clientX;
      mouseY = e.clientY;

      const deltaY = dragStartY - e.clientY;
      if (!isDragging) {
        if (Math.abs(deltaY) < 6) return;
        isDragging = true;
        curX = mouseX;
        curY = mouseY;
        setPos(curX, curY);
        el.classList.add("is-visible", "is-dragging");
        if (e.pointerType === "mouse") {
          document.body.style.cursor = "grabbing";
        }
      }

      const nextY = Math.max(0, dragStartScroll + deltaY * 1.5);
      const scroller = (window as Window & {
        smoothScroller?: { target: number; getMaxScroll: () => number };
      }).smoothScroller;
      if (scroller) {
        const max = scroller.getMaxScroll();
        scroller.target = Math.min(max, nextY);
      } else {
        window.scrollTo(0, nextY);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const target = e.target as Element | null;
      if (target?.closest?.(INTERACTIVE_SELECTOR)) return;

      isPointerDown = true;
      isDragging = false;
      mouseX = e.clientX;
      mouseY = e.clientY;
      dragStartY = e.clientY;
      dragStartScroll = window.scrollY || 0;
    };

    const onPointerUp = () => {
      hideCursor();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    document.addEventListener("mouseleave", onPointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.cursor = "";
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("mouseleave", onPointerUp);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div ref={cursorRef} className="scroll-drag-cursor" aria-hidden="true">
      <svg viewBox="0 0 14 22" fill="none">
        <path
          d="M7 2V20M7 2L3 6M7 2L11 6M7 20L3 16M7 20L11 16"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
