"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ArticleDetailView({ article }) {
  const scrollRef = useRef(null);

  const scrollGallery = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!article) return null;

  return (
    <article className="w-full bg-white text-neutral-900 pb-24 overflow-hidden">
      {/* Back navigation pill */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-6 sm:pt-8 mb-4">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>BACK TO ARTICLES</span>
        </Link>
      </div>

      {/* ============================================================== */}
      {/* 1. TOP SECTION: HERO & METADATA                                */}
      {/* ============================================================== */}
      {/* Featured Full-Width Hero Image (Touches both sides edge-to-edge) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full mb-12 sm:mb-16"
      >
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/10] min-h-[440px] sm:min-h-[520px] lg:min-h-[640px] overflow-hidden bg-neutral-100 group">
          <Image
            src={article.heroImage || article.cardImage}
            alt={article.heroAlt || article.cardTitle}
            fill
            priority
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-104"
            sizes="100vw"
          />



          {/* Navigation Arrows on Right Edge */}
          <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 bg-white/90 backdrop-blur-xs p-1 shadow-sm">
            <button
              aria-label="Next slide"
              className="p-1 text-neutral-700 hover:text-black transition-colors focus:outline-none"
            >
              <ArrowRight size={14} />
            </button>
            <button
              aria-label="Previous slide"
              className="p-1 text-neutral-700 hover:text-black transition-colors focus:outline-none"
            >
              <ArrowLeft size={14} />
            </button>
          </div>

          {/* Decorative Curved Accent Mark on Bottom Right */}
          <div className="absolute right-3 sm:right-6 bottom-3 z-10 pointer-events-none text-neutral-900">
            <svg
              width="20"
              height="26"
              viewBox="0 0 20 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M2 2 C14 8, 16 18, 12 24" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Headline, Description & Metadata Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-20 sm:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Masked Heading and Overview Paragraph */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden mb-6">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-black leading-none"
              >
                {article.heroTitle || article.cardTitle}
              </motion.h1>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-neutral-500 text-sm sm:text-[15px] leading-relaxed max-w-2xl font-serif"
            >
              {article.overviewText}
            </motion.p>
          </div>

          {/* Right Column: Project Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-4 flex flex-col gap-3.5 text-xs border-t lg:border-t-0 pt-6 lg:pt-2 border-neutral-100"
          >
            {article.metadata?.map((item) => (
              <div key={item.label} className="flex items-baseline gap-2">
                <span className="font-extrabold uppercase tracking-wider text-black w-24 shrink-0">
                  {item.label}:
                </span>
                <span className="text-neutral-500 font-medium">
                  {item.value}
                </span>
              </div>
            ))}

            {/* Social Share */}
            <div className="flex items-center gap-2 pt-2">
              <span className="font-extrabold uppercase tracking-wider text-black w-24 shrink-0">
                SHARE:
              </span>
              <div className="flex items-center gap-3 text-neutral-600 font-serif italic text-sm">
                <a
                  href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Instagram"
                  className="hover:text-black transition-colors"
                >
                  ig
                </a>
                <a
                  href="https://www.linkedin.com/company/peoplexspaces/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="hover:text-black transition-colors"
                >
                  li
                </a>
                <a
                  href="mailto:?subject=Article&body=Check%20out%20this%20article"
                  aria-label="Share via Email"
                  className="hover:text-black transition-colors"
                >
                  mail
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. MIDDLE SECTION: EDITORIAL PULL QUOTE                         */}
      {/* ============================================================== */}
      {article.quote && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-14 border-t border-neutral-100"
        >
          <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-[24px] font-serif text-neutral-800 leading-[1.35] tracking-normal max-w-2xl">
            &ldquo;{article.quote}&rdquo;
          </blockquote>
          {article.quoteAuthor && (
            <p className="mt-3 text-xs sm:text-sm font-serif italic text-neutral-500">
              {article.quoteAuthor}
            </p>
          )}
        </motion.div>
      )}

      {/* Upper Horizontal Image Repeated (Full-Width Edge-to-Edge) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full my-12 sm:my-16"
      >
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/10] min-h-[440px] sm:min-h-[520px] lg:min-h-[640px] overflow-hidden bg-neutral-100 group">
          <Image
            src={article.heroImage || article.cardImage || "/images/lux-hero.jpg"}
            alt={article.heroAlt || article.cardTitle || "Architecture detail"}
            fill
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-104"
            sizes="100vw"
          />

          {/* Decorative Curved Accent Mark on Bottom Right */}
          <div className="absolute right-4 sm:right-8 bottom-4 z-10 pointer-events-none text-neutral-900">
            <svg
              width="20"
              height="26"
              viewBox="0 0 20 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M2 2 C14 8, 16 18, 12 24" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* 3. NARRATIVE FEATURE STORY                                      */}
      {/* ============================================================== */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-20 sm:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-black mb-6">
              {article.storyTitle || article.cardTitle}
            </h2>

            <div className="flex flex-col gap-6 text-sm sm:text-[15px] font-serif text-neutral-600 leading-relaxed">
              {article.storyParagraphs?.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Feature Image Column with Caption */}
          {article.storyImage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100 group">
                <Image
                  src={article.storyImage}
                  alt={article.storyTitle || "Featured story image"}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              {article.storyImageCaption && (
                <p className="mt-3 text-[11px] text-neutral-400 font-serif leading-tight">
                  {article.storyImageCaption}
                </p>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Horizontal Full-Width Image (Repeated) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full my-12 sm:my-16"
      >
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/10] min-h-[440px] sm:min-h-[520px] lg:min-h-[640px] overflow-hidden bg-neutral-100 group">
          <Image
            src={article.heroImage || article.cardImage || "/images/lux-hero.jpg"}
            alt={article.heroAlt || article.cardTitle || "Architecture detail"}
            fill
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-104"
            sizes="100vw"
          />

          {/* Decorative Curved Accent Mark on Bottom Right */}
          <div className="absolute right-4 sm:right-8 bottom-4 z-10 pointer-events-none text-neutral-900">
            <svg
              width="20"
              height="26"
              viewBox="0 0 20 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M2 2 C14 8, 16 18, 12 24" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* NARRATIVE FEATURE STORY (Repeated) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-20 sm:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-black mb-6">
              {article.storyTitle || article.cardTitle}
            </h2>

            <div className="flex flex-col gap-6 text-sm sm:text-[15px] font-serif text-neutral-600 leading-relaxed">
              {article.storyParagraphs?.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Feature Image Column with Caption */}
          {article.storyImage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100 group">
                <Image
                  src={article.storyImage}
                  alt={article.storyTitle || "Featured story image"}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              {article.storyImageCaption && (
                <p className="mt-3 text-[11px] text-neutral-400 font-serif leading-tight">
                  {article.storyImageCaption}
                </p>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. HORIZONTAL ARCHITECTURE GALLERY CAROUSEL                     */}
      {/* ============================================================== */}
      {article.gallery?.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-8 border-t border-neutral-100">
          <div
            ref={scrollRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start"
          >
            {article.gallery.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="flex flex-col group cursor-pointer"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={`Architecture photo ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-3 text-[11px] text-neutral-400 font-serif leading-tight">
                  {item.caption}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Carousel Arrow Buttons */}
          <div className="flex items-center justify-center gap-3 mt-12">
            <button
              onClick={() => scrollGallery("left")}
              aria-label="Previous gallery slide"
              className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black hover:scale-110 transition-all focus:outline-none"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              onClick={() => scrollGallery("right")}
              aria-label="Next gallery slide"
              className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black hover:scale-110 transition-all focus:outline-none"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
