"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { discourseQuotes as quotes } from "@/data/discourseQuotes";

export default function DiscourseContent() {

  return (
    <div className="w-full bg-white text-neutral-900 pb-28 sm:pb-36 overflow-hidden">
      {/* ============================================================== */}
      {/* 1. TOP HERO: THE DISCOURSE                                     */}
      {/* ============================================================== */}
      <section className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] min-h-[460px] sm:min-h-[520px] lg:min-h-[600px] overflow-hidden bg-neutral-100">
        {/* Background Image: Collective discussion under pine tree */}
        <Image
          src="/images/discourse-hero.webp"
          alt="The Discourse - Collective architectural conversation"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Subtle dark vignette on bottom-left for crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none md:bg-gradient-to-r md:from-black/45 md:via-black/15" />

        {/* Social Icons on Far Left Edge (Desktop) */}
        <div className="hidden sm:flex absolute left-6 sm:left-10 top-1/3 -translate-y-1/2 z-20 flex-col items-center gap-5 text-white/80">
          <a
            href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white hover:text-white/60 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/company/peoplexspaces/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white hover:text-white/60 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
            </svg>
          </a>
          <a
            href="mailto:contact@peoplexspaces.com"
            aria-label="Email"
            className="text-white hover:text-white/60 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>
        </div>



        {/* Text Overlay: THE DISCOURSE */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 sm:p-12 md:p-16 lg:p-20">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.92] drop-shadow-sm"
            >
              THE DISCOURSE
            </motion.h1>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. MIDDLE CONTENT: ABOUT US + QUESTION HEADLINE                */}
      {/* ============================================================== */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 pt-20 sm:pt-28 pb-12 sm:pb-16 text-center">

        {/* Centered Body Paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-neutral-600 font-serif text-base sm:text-lg md:text-[18px] leading-relaxed max-w-3xl mx-auto mb-16 sm:mb-24 space-y-6 text-center"
        >
          <p>
            The built environment is never just about buildings, streets or spaces. It is shaped by the people who inhabit it, the lives they lead, the systems they navigate and the ways they make space their own.
          </p>
          <p>
            <a
              href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-black underline underline-offset-4 decoration-neutral-300 hover:decoration-black transition-colors"
            >
              The Discourse
            </a>{" "}
            brings together architects, designers, urbanists, writers, researchers and other voices to explore questions that sit at the intersection of people and the built environment. Each edition begins with a shared question, but leaves the answers open. Contributors draw from their own disciplines, experiences and observations, offering perspectives that may converge, contradict or challenge one another.
          </p>
          <p>
            Moving between professional practice and everyday realities, The Discourse looks beyond established ideas of how spaces should function to question how they are actually experienced, negotiated and transformed.
          </p>
          <p className="font-serif italic font-medium text-black text-lg sm:text-xl tracking-tight pt-2">
            Because understanding the spaces we inhabit requires more than one point of view.
          </p>
        </motion.div>

        {/* Giant Centered Headline + Italic Sub-question */}
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black uppercase tracking-tight text-black leading-[1.1] max-w-4xl mx-auto mb-6 sm:mb-8"
        >
          Do people shape cities, or do cities shape the people who inhabit them?
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-serif italic font-normal text-neutral-600 text-lg sm:text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-20 sm:mb-28"
        >
          Are we shaping our cities, or simply adapting to the cities shaped for us?
        </motion.p>

        {/* ============================================================== */}
        {/* 3. 3 QUOTE BLOCKS STACKED VERTICALLY SEPARATELY                */}
        {/* ============================================================== */}
        <div className="flex flex-col gap-16 sm:gap-20 max-w-5xl mx-auto">
          {quotes.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center relative"
            >
              {/* Double Quote SVG Icon */}
              <div className="mb-5 flex justify-center text-neutral-900">
                <svg
                  className="w-7 h-7 fill-current"
                  viewBox="0 0 26 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.1 1.6c1.1 1 1.6 2.4 1.6 4.1 0 .8-.1 1.6-.3 2.4-.2.8-.6 2-1.3 3.5L6.6 20H.6l2.6-9.3c-1-.4-1.8-1.1-2.4-1.9C.3 7.9 0 6.9 0 5.6c0-1.7.6-3 1.7-4.1C2.8.5 4.2 0 5.9 0s3.1.5 4.2 1.6zM24.4 1.6c1.1 1 1.6 2.4 1.6 4.1 0 .8-.1 1.6-.3 2.4-.2.8-.6 2-1.3 3.5L20.9 20h-6l2.6-9.3c-1-.4-1.8-1.1-2.4-1.9-.6-.9-.8-1.9-.8-3.1 0-1.7.6-3 1.7-4.1 1.1-1 2.5-1.6 4.2-1.6 1.7 0 3.1.5 4.2 1.6z" />
                </svg>
              </div>

              {/* Quote Body Paragraph */}
              <blockquote className="text-sm sm:text-base md:text-[17px] font-serif italic text-neutral-600 leading-[1.45] max-w-5xl px-4 mb-5 space-y-2.5">
                {item.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>
                    {pIdx === 0 ? "\u201C" : ""}
                    {para}
                    {pIdx === item.paragraphs.length - 1 ? "\u201D" : ""}
                  </p>
                ))}
              </blockquote>

              {/* Author & Role (Matched to Team Card Style) */}
              <cite className="not-italic block">
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg font-bold tracking-tight text-black hover:underline underline-offset-4 decoration-neutral-400 hover:decoration-black transition-colors"
                >
                  {item.author}
                </a>
                {item.role && (
                  <span className="block text-xs text-neutral-500 mt-1">
                    {item.role}
                  </span>
                )}
              </cite>

              {/* Subtle divider between items (except the last one) */}
              {idx < quotes.length - 1 && (
                <div className="w-12 h-[1px] bg-neutral-200 mt-16 sm:mt-20" />
              )}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
