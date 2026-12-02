"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ArticleDetailView({
  article,
  backHref = "/projects",
  backLabel = "BACK TO PROJECTS",
}) {
  const scrollRef = useRef(null);
  const [heroIndex, setHeroIndex] = useState(0);

  if (!article) return null;

  const heroSlides =
    article.heroImages?.length > 0
      ? article.heroImages
      : [
          {
            src: article.heroImage || article.cardImage,
            alt: article.heroAlt || article.cardTitle,
          },
        ];

  const currentHero = heroSlides[heroIndex % heroSlides.length];

  const handleNextHero = () => {
    setHeroIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrevHero = () => {
    setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const sections =
    article.sections?.length > 0
      ? article.sections
      : [
          {
            bannerImage: article.heroImage || article.cardImage,
            bannerAlt: article.heroAlt || article.cardTitle,
            title: article.storyTitle || article.cardTitle,
            paragraphs: article.storyParagraphs || [],
            image: article.storyImage,
            imageAlt: article.storyTitle || "Featured story image",
            imageCaption: article.storyImageCaption,
          },
        ];

  const scrollGallery = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <article className="w-full bg-white text-neutral-900 pb-24 overflow-hidden">
      {/* Back navigation pill */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-6 sm:pt-8 mb-4">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>{backLabel}</span>
        </Link>
      </div>

      {/* ============================================================== */}
      {/* 1. TOP SECTION: HERO & METADATA                                */}
      {/* ============================================================== */}
      {/* Featured Full-Width Horizontal Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full mb-12 sm:mb-16"
      >
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[82vh] min-h-[360px] sm:min-h-[480px] overflow-hidden bg-neutral-100 group">
          <Image
            key={currentHero.src}
            src={currentHero.src}
            alt={currentHero.alt || article.cardTitle}
            fill
            priority
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
            sizes="100vw"
          />

          {/* Navigation Arrows on Right Edge */}
          {heroSlides.length > 1 && (
            <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 bg-white/90 backdrop-blur-xs p-1 shadow-sm">
              <button
                type="button"
                onClick={handleNextHero}
                aria-label="Next slide"
                className="p-1 text-neutral-700 hover:text-black transition-colors focus:outline-none cursor-pointer"
              >
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={handlePrevHero}
                aria-label="Previous slide"
                className="p-1 text-neutral-700 hover:text-black transition-colors focus:outline-none cursor-pointer"
              >
                <ArrowLeft size={14} />
              </button>
            </div>
          )}

          {/* Slide Counter when multiple hero images exist */}
          {heroSlides.length > 1 && (
            <div className="absolute left-4 sm:left-8 bottom-4 z-20 bg-black/60 text-white text-[10px] font-bold tracking-[0.2em] px-2.5 py-1 backdrop-blur-xs">
              0{(heroIndex % heroSlides.length) + 1} / 0{heroSlides.length}
            </div>
          )}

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

      {/* Headline, DEK, Overview Body Copy & Metadata Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-20 sm:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Masked Heading, DEK, and Overview Paragraph */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden mb-5">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black leading-[1.05]"
              >
                {article.heroTitle || article.cardTitle}
              </motion.h1>
            </div>

            {article.heroSubtitle && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-neutral-800 text-base sm:text-lg font-serif italic leading-relaxed max-w-2xl mb-6"
              >
                {article.heroSubtitle}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-5 text-neutral-600 text-sm sm:text-[15px] leading-relaxed max-w-2xl font-serif"
            >
              {(Array.isArray(article.overviewText)
                ? article.overviewText
                : String(article.overviewText || "").split("\n\n")
              )
                .filter(Boolean)
                .map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
            </motion.div>
          </div>

          {/* Right Column: Project Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 flex flex-col gap-3.5 text-xs border-t lg:border-t-0 pt-6 lg:pt-2 border-neutral-100"
          >
            {article.metadata?.map((item) => (
              <div key={item.label} className="flex items-baseline gap-3">
                <span className="font-extrabold uppercase tracking-wider text-black w-36 sm:w-40 shrink-0">
                  {item.label}:
                </span>
                <span className="text-neutral-600 font-medium leading-relaxed">
                  {item.value}
                </span>
              </div>
            ))}

            {/* Social Share */}
            <div className="flex items-center gap-3 pt-2">
              <span className="font-extrabold uppercase tracking-wider text-black w-36 sm:w-40 shrink-0">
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
          <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-[24px] font-serif text-neutral-800 leading-[1.35] tracking-normal max-w-3xl">
            &ldquo;{article.quote}&rdquo;
          </blockquote>
          {article.quoteAuthor && (
            <p className="mt-3 text-xs sm:text-sm font-serif italic text-neutral-500">
              {article.quoteAuthor}
            </p>
          )}
        </motion.div>
      )}

      {/* ============================================================== */}
      {/* 3. ALTERNATING HORIZONTAL BANNERS & VERTICAL FEATURE SECTIONS  */}
      {/* ============================================================== */}
      {sections.map((section, sIdx) => (
        <div key={sIdx}>
          {/* Full-Width Horizontal Banner */}
          {section.bannerImage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full my-12 sm:my-16"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[82vh] min-h-[360px] sm:min-h-[480px] overflow-hidden bg-neutral-100 group">
                <Image
                  src={section.bannerImage}
                  alt={section.bannerAlt || section.title || article.cardTitle}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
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
              {section.bannerCaption && (
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                  <p className="mt-3 text-[11px] text-neutral-500 font-serif leading-relaxed">
                    {section.bannerCaption}
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* Narrative + Vertical 4:5 Feature Image */}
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
                  {section.title}
                </h2>

                <div className="flex flex-col gap-6 text-sm sm:text-[15px] font-serif text-neutral-600 leading-relaxed">
                  {section.paragraphs?.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </motion.div>

              {/* Right Vertical Image Column with Caption */}
              {section.image && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="lg:col-span-5"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100 group">
                    <Image
                      src={section.image}
                      alt={section.imageAlt || section.title || "Featured story image"}
                      fill
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                  {section.imageCaption && (
                    <p className="mt-3 text-[11px] text-neutral-500 font-serif leading-relaxed">
                      {section.imageCaption}
                    </p>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* ============================================================== */}
      {/* 4. VERTICAL ARCHITECTURE GALLERY (4:5 GRID)                    */}
      {/* ============================================================== */}
      {article.gallery?.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-12 border-t border-neutral-100">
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
                    alt={item.caption || `Architecture photo ${index + 1}`}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-3 text-[11px] text-neutral-500 font-serif leading-relaxed">
                  {item.caption}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Carousel Arrow Buttons */}
          <div className="flex items-center justify-center gap-3 mt-12">
            <button
              type="button"
              onClick={() => scrollGallery("left")}
              aria-label="Previous gallery slide"
              className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black hover:scale-110 transition-all focus:outline-none"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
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
