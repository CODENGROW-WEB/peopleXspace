"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { discourseQuotes as testimonials } from "@/data/discourseQuotes";

export default function Testimonials() {

  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection) => {
    setPage(([prevPage]) => {
      let nextPage = prevPage + newDirection;
      if (nextPage < 0) nextPage = testimonials.length - 1;
      if (nextPage >= testimonials.length) nextPage = 0;
      return [nextPage, newDirection];
    });
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 60 : -60,
      opacity: 0,
    }),
  };

  return (
    <section
      id="discourse"
      className="relative w-full bg-white py-24 sm:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden border-t border-neutral-100"
    >


      <div className="max-w-7xl mx-auto relative flex flex-col items-center text-center">
        {/* Double Quote SVG Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-neutral-900"
        >
          <svg
            className="w-8 h-8 fill-current"
            viewBox="0 0 26 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M10.1 1.6c1.1 1 1.6 2.4 1.6 4.1 0 .8-.1 1.6-.3 2.4-.2.8-.6 2-1.3 3.5L6.6 20H.6l2.6-9.3c-1-.4-1.8-1.1-2.4-1.9C.3 7.9 0 6.9 0 5.6c0-1.7.6-3 1.7-4.1C2.8.5 4.2 0 5.9 0s3.1.5 4.2 1.6zM24.4 1.6c1.1 1 1.6 2.4 1.6 4.1 0 .8-.1 1.6-.3 2.4-.2.8-.6 2-1.3 3.5L20.9 20h-6l2.6-9.3c-1-.4-1.8-1.1-2.4-1.9-.6-.9-.8-1.9-.8-3.1 0-1.7.6-3 1.7-4.1 1.1-1 2.5-1.6 4.2-1.6 1.7 0 3.1.5 4.2 1.6z" />
          </svg>
        </motion.div>

        {/* Carousel Content */}
        <div className="relative min-h-[170px] sm:min-h-[150px] flex items-center justify-center w-full overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={page}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
              }}
              className="flex flex-col items-center w-full"
            >
              <div className="text-neutral-600 text-sm sm:text-[15px] md:text-base leading-[1.45] italic max-w-5xl px-10 sm:px-16 font-serif space-y-2.5">
                {testimonials[page].paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>
                    {pIdx === 0 ? "\u201C" : ""}
                    {para}
                    {pIdx === testimonials[page].paragraphs.length - 1 ? "\u201D" : ""}
                  </p>
                ))}
              </div>

              {/* Author & Role */}
              <div className="mt-8">
                <h5 className="text-base sm:text-lg font-bold tracking-tight text-black">
                  <a
                    href={testimonials[page].instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4 decoration-neutral-400 hover:decoration-black transition-colors"
                  >
                    {testimonials[page].author}
                  </a>
                </h5>
                {testimonials[page].role && (
                  <span className="block text-xs text-neutral-500 mt-1">
                    {testimonials[page].role}
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows on Left and Right sides */}
        <div className="w-full flex items-center justify-between absolute top-1/2 -translate-y-1/2 pointer-events-none px-0 sm:px-4">
          <button
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
            className="pointer-events-auto p-2.5 text-neutral-400 hover:text-black hover:scale-125 transition-all focus:outline-none"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
            className="pointer-events-auto p-2.5 text-neutral-400 hover:text-black hover:scale-125 transition-all focus:outline-none"
          >
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Slide Indicator Dots & Counter */}
        <div className="flex flex-col items-center gap-3 mt-10">
          <div className="flex items-center gap-2">
            {testimonials.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setPage([idx, idx > page ? 1 : -1])}
                aria-label={`Go to quote ${idx + 1}`}
                className={`transition-all duration-300 rounded-full focus:outline-none ${
                  page === idx
                    ? "w-6 h-1.5 bg-black"
                    : "w-1.5 h-1.5 bg-neutral-300 hover:bg-neutral-500"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400">
            0{page + 1} / 0{testimonials.length}
          </span>
        </div>
      </div>
    </section>
  );
}
