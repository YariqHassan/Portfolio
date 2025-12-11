"use client";

import { useEffect } from "react";

/**
 * SmoothScroll component
 * Replicates WordPress Smooth Scroll plugin behavior
 * Uses fixed step size with easeOutQuad easing
 */
export function SmoothScroll() {
  useEffect(() => {
    // Skip on mobile/touch devices
    if (typeof window === "undefined" || "ontouchstart" in window) {
      return;
    }

    // Configuration - matches WordPress Smooth Scroll plugin defaults
    const stepSize = 100; // Pixels per scroll step
    const animationTime = 400; // Duration in ms
    const pulseScale = 4; // Pulse effect intensity

    let scrollY = window.scrollY;
    let scrollTargetY = window.scrollY;
    let animationRunning = false;
    let rafId: number | null = null;
    let startTime: number | null = null;
    let startY = 0;

    // Easing function - easeOutQuad (WordPress default)
    const easeOutQuad = (t: number): number => {
      return t * (2 - t);
    };

    // Pulse function for momentum feel
    const pulse = (x: number): number => {
      let val: number;
      if (x >= 1) return 1;
      if (x <= 0) return 0;

      val = Math.pow(x, pulseScale);
      return 1 - Math.pow(1 - x, pulseScale);
    };

    // Animation loop
    const animate = (timestamp: number) => {
      if (!startTime) {
        startTime = timestamp;
        startY = scrollY;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / animationTime, 1);

      // Apply easing
      const easedProgress = easeOutQuad(progress);

      // Calculate new position
      const distance = scrollTargetY - startY;
      scrollY = startY + distance * easedProgress;

      // Apply scroll
      window.scrollTo(0, scrollY);

      // Continue or stop animation
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        scrollY = scrollTargetY;
        animationRunning = false;
        startTime = null;
        rafId = null;
      }
    };

    // Start animation
    const startAnimation = () => {
      if (!animationRunning) {
        animationRunning = true;
        startTime = null;
        startY = scrollY;
        rafId = requestAnimationFrame(animate);
      } else {
        // Reset animation with new target
        startTime = null;
        startY = scrollY;
      }
    };

    // Handle wheel event
    const handleWheel = (e: WheelEvent) => {
      // Don't interfere with horizontal scroll, pinch zoom, or form elements
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      const target = e.target as HTMLElement;
      if (target.tagName === "TEXTAREA" || target.tagName === "INPUT") {
        return;
      }

      e.preventDefault();

      // Normalize wheel delta across browsers
      let delta = e.deltaY;
      if (e.deltaMode === 1) {
        // Line mode
        delta *= 40;
      } else if (e.deltaMode === 2) {
        // Page mode
        delta *= 800;
      }

      // Calculate scroll amount with step size
      const direction = delta > 0 ? 1 : -1;
      const scrollAmount = Math.max(Math.abs(delta), stepSize) * direction;

      // Update target position
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollTargetY = Math.max(0, Math.min(scrollTargetY + scrollAmount, maxScroll));

      // Start or update animation
      startAnimation();
    };

    // Sync with external scroll changes (keyboard, scrollbar drag)
    const handleScroll = () => {
      if (!animationRunning) {
        scrollY = window.scrollY;
        scrollTargetY = window.scrollY;
      }
    };

    // Handle keyboard navigation
    const handleKeydown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "TEXTAREA" || target.tagName === "INPUT") {
        return;
      }

      let scrollAmount = 0;
      const pageHeight = window.innerHeight;

      switch (e.key) {
        case "ArrowDown":
          scrollAmount = stepSize;
          break;
        case "ArrowUp":
          scrollAmount = -stepSize;
          break;
        case "PageDown":
        case " ":
          if (!e.shiftKey) {
            scrollAmount = pageHeight * 0.9;
            e.preventDefault();
          }
          break;
        case "PageUp":
          scrollAmount = -pageHeight * 0.9;
          e.preventDefault();
          break;
        case "Home":
          scrollTargetY = 0;
          startAnimation();
          e.preventDefault();
          return;
        case "End":
          scrollTargetY = document.documentElement.scrollHeight - window.innerHeight;
          startAnimation();
          e.preventDefault();
          return;
        default:
          return;
      }

      if (scrollAmount !== 0) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        scrollTargetY = Math.max(0, Math.min(scrollTargetY + scrollAmount, maxScroll));
        startAnimation();
      }
    };

    // Add event listeners
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeydown);

    // Cleanup
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeydown);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return null;
}
