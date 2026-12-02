"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Instant or tight spring for the small center dot
  const dotConfig = { damping: 35, stiffness: 800, mass: 0.05 };
  const dotX = useSpring(mouseX, dotConfig);
  const dotY = useSpring(mouseY, dotConfig);

  // Fluid trailing spring for the outer floating ring
  const ringConfig = { damping: 25, stiffness: 220, mass: 0.2 };
  const ringX = useSpring(mouseX, ringConfig);
  const ringY = useSpring(mouseY, ringConfig);

  useEffect(() => {
    // Only enable custom cursor for devices with mouse / fine pointer
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!isVisible) {
        setIsVisible(true);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Detect clickable elements to scale cursor smoothly
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = Boolean(
        target.closest("a, button, [role='button'], input, textarea, select, .cursor-pointer, [data-cursor-hover]")
      );
      setIsHovered(isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden select-none">
      {/* 1. Small Solid Yellow Center Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovered ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#FACC15] shadow-[0_0_4px_rgba(0,0,0,0.2)]" />
      </motion.div>

      {/* 2. Smooth Floating Trailing Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          opacity: isVisible ? (isHovered ? 0.95 : 0.75) : 0,
          scale: isHovered ? 1.8 : 1,
          borderColor: isHovered ? "rgba(234, 179, 8, 0.95)" : "rgba(250, 204, 21, 0.7)",
          backgroundColor: isHovered ? "rgba(250, 204, 21, 0.14)" : "transparent",
        }}
        transition={{
          scale: { type: "spring", damping: 18, stiffness: 280 },
          opacity: { duration: 0.2 },
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center rounded-full border-[1.5px] border-[#FACC15] w-8 h-8"
      />
    </div>
  );
}
