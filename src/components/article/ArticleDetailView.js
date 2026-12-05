"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function ArticleDetailView({
  article,
  backHref = "/projects",
  backLabel = "BACK TO PROJECTS",
}) {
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
            className="object-cover object-center"
            sizes="100vw"
          />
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
                className="text-3xl sm:text-4xl md:text-5xl font-sans font-black uppercase tracking-tight text-black leading-[1.05]"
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
              className="mt-10 sm:mt-12 flex flex-col gap-5 text-neutral-600 text-sm sm:text-[15px] leading-relaxed text-justify max-w-2xl font-serif"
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
                className="mt-20 sm:mt-24 max-w-2xl"
              >
                <blockquote className="text-neutral-800 text-base sm:text-lg font-serif italic leading-relaxed text-justify">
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
            className="lg:col-span-5 flex flex-col gap-3.5 text-sm sm:text-[15px] font-serif leading-relaxed border-t lg:border-t-0 pt-6 lg:pt-12 border-neutral-100"
          >
            {article.metadata?.map((item) => (
              <div key={item.label} className="flex items-baseline gap-3">
                <span className="font-normal tracking-wide text-black w-44 sm:w-48 shrink-0">
                  {item.label.charAt(0).toUpperCase() + item.label.slice(1).toLowerCase()}:
                </span>
                <span className="text-neutral-600 font-normal leading-relaxed">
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
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </div>
              {section.bannerCaption && (
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                  <p className="mt-3 text-[10px] text-neutral-500 font-serif leading-relaxed text-justify">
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
                <h2 className="text-xs sm:text-sm font-sans font-extrabold uppercase tracking-[0.2em] text-black mb-6">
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
                    <p className="mt-3 text-[10px] text-neutral-500 font-serif leading-relaxed text-justify">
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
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
                <p className="mt-3 text-[10px] text-neutral-500 font-serif leading-relaxed text-justify">
                  {item.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
