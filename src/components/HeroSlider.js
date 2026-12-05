"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

export default function HeroSlider() {
  const slides = [
    {
      num: "01",
      title1: "Can fungi find their way",
      title2: "into architecture?",
      tabTitle: "Anomalia Studio LLP",
      category: "Material Innovation",
      image: "/images/slide-1.webp",
      href: "/projects/mycomuseum",
    },
    {
      num: "02",
      title1: "Where Does Caregiving",
      title2: "Belong in the City?",
      tabTitle: "Aangan Collaborative LLP",
      category: "Social Infrastructure",
      image: "/images/slide-2.webp",
      href: "/projects/she-block",
    },
    {
      num: "03",
      title1: "Is there life beneath",
      title2: "a flyover?",
      tabTitle: "Compartment S4",
      category: "Urban Public Space",
      image: "/images/slide-3.webp",
      href: "/projects/shivananda-pause-park",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance slides every 6 seconds unless hovered/paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex, isPaused, slides.length]);

  const currentSlide = slides[currentIndex];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[78vh] sm:h-[84vh] md:h-[90vh] min-h-[580px] overflow-hidden bg-neutral-900"
    >
      {/* Background Slide with Smooth Crossfade & Continuous Ken Burns Zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.03 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: 6.5, ease: "easeOut" },
          }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={currentSlide.image}
            alt={`${currentSlide.title1} ${currentSlide.title2}`}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Subtle natural vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Left Social Media Icons */}
      <div className="absolute left-4 sm:left-8 md:left-12 top-1/3 -translate-y-1/2 z-20 flex flex-col items-center gap-4">
        {/* Instagram */}
        <a
          href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="w-7 h-7 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:scale-110 transition-all text-xs"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/company/peoplexspaces/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="w-7 h-7 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:scale-110 transition-all text-xs"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
          </svg>
        </a>

        {/* Email */}
        <a
          href="mailto:contact@peoplexspaces.com"
          aria-label="Email"
          className="w-7 h-7 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:scale-110 transition-all text-xs"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
        </a>
      </div>

      {/* Main Hero Content (Masked Split-Text Reveal) */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-10 sm:px-14 md:px-20 lg:px-24 flex flex-col justify-center pb-28 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div key={currentIndex} className="max-w-4xl">
            {/* Title Line 1 (Masked slide up) */}
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-115%", opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="block text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold uppercase tracking-tight text-white leading-[1.06] select-none drop-shadow-sm"
              >
                {currentSlide.title1}
              </motion.span>
            </div>

            {/* Title Line 2 (Masked slide up with slight delay) */}
            <div className="overflow-hidden mt-1 sm:mt-2">
              <motion.span
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-115%", opacity: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold uppercase tracking-tight text-white leading-[1.06] select-none drop-shadow-sm"
              >
                {currentSlide.title2}
              </motion.span>
            </div>

            {/* + VIEW MORE Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-8"
            >
              <Link
                href={currentSlide.href}
                className="inline-flex items-center gap-2.5 bg-white text-black hover:bg-neutral-100 transition-all duration-300 font-bold text-xs uppercase tracking-[0.25em] px-7 py-3.5 shadow-md group hover:-translate-y-0.5"
              >
                <Plus size={14} className="text-black transition-transform group-hover:rotate-90 duration-300" />
                <span>VIEW MORE</span>
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>



      {/* Slider Tabs Overlay Card on Bottom Right with Animated Progress Bar */}
      <div className="absolute bottom-0 right-0 z-30 w-full sm:w-auto max-w-full sm:max-w-2xl bg-white shadow-[-10px_-10px_30px_rgba(0,0,0,0.05)] border-t border-l border-neutral-100">
        <div className="grid grid-cols-3 divide-x divide-neutral-200">
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.num}
                onClick={() => setCurrentIndex(idx)}
                className={`p-4 sm:p-6 lg:p-7 text-left transition-all duration-200 focus:outline-none group relative overflow-hidden ${
                  isActive ? "bg-white" : "bg-neutral-50/70 hover:bg-white"
                }`}
              >
                {/* Active Tab Top Progress Line (fills over 6 seconds) */}
                {isActive && (
                  <motion.div
                    key={`progress-${idx}`}
                    initial={{ width: "0%" }}
                    animate={{ width: isPaused ? undefined : "100%" }}
                    transition={{ duration: 6, ease: "linear" }}
                    className="absolute top-0 left-0 h-[2px] bg-black"
                  />
                )}

                {/* Number */}
                <span
                  className={`block text-[11px] sm:text-xs font-semibold mb-1 transition-colors ${
                    isActive ? "text-black" : "text-neutral-400 group-hover:text-neutral-600"
                  }`}
                >
                  {slide.num}
                </span>

                {/* Title */}
                <p
                  className={`text-[11px] sm:text-xs md:text-[13px] font-bold uppercase tracking-tight leading-tight transition-colors line-clamp-2 ${
                    isActive ? "text-black font-extrabold" : "text-neutral-500 group-hover:text-black"
                  }`}
                >
                  {slide.tabTitle}
                </p>

                {/* Category */}
                <span className="block text-[10px] sm:text-[11px] text-neutral-400 font-normal mt-1">
                  {slide.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
