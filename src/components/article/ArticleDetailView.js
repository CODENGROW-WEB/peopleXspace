"use client";

import { useRef } from "react";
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

  if (!article) return null;

  const heroImageSrc =
    article.heroImage || article.heroImages?.[0]?.src || article.cardImage;
  const heroImageAlt =
    article.heroAlt || article.heroImages?.[0]?.alt || article.cardTitle;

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
            src={heroImageSrc}
            alt={heroImageAlt}
            fill
            priority
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
            sizes="100vw"
          />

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
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mb-16 sm:mb-20">
        {/* Heading & Subtitle */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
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
                className="text-neutral-800 text-base sm:text-lg font-serif italic leading-relaxed text-justify max-w-2xl mb-5"
              >
                {article.heroSubtitle}
              </motion.p>
            )}
          </div>
        </div>

        {/* Overview Paragraph, Pull Quote & Right Metadata (Aligned at Paragraph Start) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Overview Paragraph & Editorial Pull Quote */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-5 text-neutral-600 text-sm sm:text-[15px] leading-relaxed text-justify max-w-2xl font-serif"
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

            {article.quote && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
                className="mt-5 max-w-2xl"
              >
                <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-[24px] font-serif text-neutral-800 leading-[1.35] tracking-normal text-justify">
                  &ldquo;{article.quote}&rdquo;
                </blockquote>
                {article.quoteAuthor && (
                  <p className="mt-3 text-xs sm:text-sm font-serif italic text-neutral-500">
                    {article.quoteAuthor}
                  </p>
                )}
              </motion.div>
            )}
          </div>

          {/* Right Column: Project Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 flex flex-col gap-3.5 text-xs border-t lg:border-t-0 pt-6 lg:pt-0.5 border-neutral-100"
          >
            {article.metadata?.map((item) => (
              <div key={item.label} className="flex items-baseline gap-3">
                <span className="font-normal uppercase tracking-wider text-black w-40 sm:w-44 shrink-0">
                  {item.label}:
                </span>
                <span className="text-neutral-600 font-medium leading-relaxed">
                  {item.parts
                    ? item.parts.map((part, idx) =>
                        part.href ? (
                          <a
                            key={idx}
                            href={part.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-4 decoration-neutral-300 hover:text-black hover:decoration-black transition-colors"
                          >
                            {part.text}
                          </a>
                        ) : (
                          <span key={idx}>{part.text}</span>
                        )
                      )
                    : item.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. ALTERNATING HORIZONTAL BANNERS & VERTICAL FEATURE SECTIONS  */}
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
                  <p className="mt-3 text-[11px] text-neutral-500 font-serif leading-relaxed text-justify">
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

                <div className="flex flex-col gap-6 text-sm sm:text-[15px] font-serif text-neutral-600 leading-relaxed text-justify">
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
                    <p className="mt-3 text-[11px] text-neutral-500 font-serif leading-relaxed text-justify">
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
                <p className="mt-3 text-[11px] text-neutral-500 font-serif leading-relaxed text-justify">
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
