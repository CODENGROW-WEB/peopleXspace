"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function VideoBanner() {
  const containerRef = useRef(null);

  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] min-h-[480px] bg-neutral-900 overflow-hidden"
    >
      {/* Background Architectural Video with Parallax Motion playing continuously */}
      <motion.div style={{ y, scale }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <video
          src="/videos/people-x-spaces.mp4"
          autoPlay
          loop
          muted
          playsInline
          poster="/images/video-bg.jpg"
          className="w-full h-full object-cover object-center pointer-events-none"
        />
      </motion.div>
    </section>
  );
}
