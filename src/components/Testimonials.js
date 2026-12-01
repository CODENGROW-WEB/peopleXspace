"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote:
        "Pletun epsu dolor sit amet, teture adipiscing elit, sed do usmod port dunt ut labore et dolore. Ut enim ad minim veniam exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.mollit anim id est laborum.",
      author: "OLLIE CASTRO",
      role: "Architect",
    },
    {
      id: 2,
      quote:
        "Eget cursus purus. Ut tempor iaculis dolor, eget pharetra lorem gravida vel. Nunc dignissim mauris ac est fermentum, et sodales sem interdum. Integer ac augue urna. In condimentum quis odio eu blandit. Etiam a diam sit amet erat varius molestie.",
      author: "ELENA ROSTOVA",
      role: "Interior Designer",
    },
    {
      id: 3,
      quote:
        "Architecture should speak of its time and place, but yearn for timelessness. Design is not just what it looks like and feels like. Design is how it functions, inspires, and elevates everyday existence.",
      author: "MARCUS CHEN",
      role: "Urban Planner",
    },
    {
      id: 4,
      quote:
        "Simplicity is about subtracting the obvious and adding the meaningful. Every spatial threshold should offer a dialogue between tactile natural materials, framed vistas, and sculpted natural light.",
      author: "CHARLI HOPPER",
      role: "Principal Architect",
    },
    {
      id: 5,
      quote:
        "True contemporary minimalism does not strip away personality; it strips away distraction. When the superfluous is removed, the soul of craftsmanship, raw texture, and shadow takes center stage.",
      author: "NYLAH RUIZ",
      role: "Lead Architect",
    },
  ];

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


      <div className="max-w-4xl mx-auto relative flex flex-col items-center text-center">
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
              <p className="text-neutral-600 text-sm sm:text-base md:text-lg leading-relaxed italic max-w-2xl px-4 font-serif">
                &ldquo;{testimonials[page].quote}&rdquo;
              </p>

              {/* Author & Job */}
              <div className="mt-8">
                <h5 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-black">
                  {testimonials[page].author}
                </h5>
                <span className="block text-xs text-neutral-400 font-normal mt-1">
                  {testimonials[page].role}
                </span>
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

        {/* 5-Slide Indicator Dots & Counter */}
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
