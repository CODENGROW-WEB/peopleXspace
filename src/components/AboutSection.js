"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
      {/* Decorative subtle curve on the right edge */}
      <div className="absolute right-4 sm:right-10 top-0 -translate-y-6 pointer-events-none text-neutral-800">
        <svg
          width="24"
          height="36"
          viewBox="0 0 24 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="opacity-80"
        >
          <path d="M4 2 C16 12, 20 24, 18 34" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Main Heading with Masked Slide-up on Scroll */}
        <div className="max-w-2xl mb-16 md:mb-20 overflow-hidden">
          <motion.h2
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-black leading-[1.05]"
          >
            OVER 10 YEARS
            <br />
            IN THE GAME
          </motion.h2>
        </div>

        {/* Two-Column Grid with Smooth Staggered Fade Up */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
          {/* Column 1: BETWEEN PEOPLE AND SPACES */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-black mb-4">
              Between People and Spaces
            </h3>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-serif">
              <a
                href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-black underline underline-offset-4 decoration-neutral-300 hover:decoration-black transition-colors"
              >
                People × Spaces
              </a>{" "}
              is an independent editorial platform that examines architecture through the intersecting lenses of people, place, and culture. We look beyond buildings as finished objects to explore the political, social, cultural and environmental forces that shape the built world. From the geographies that influence how we build to the materials we extract, the communities we design for and the histories embedded in our cities, we are interested in the many conditions that give architecture its meaning. Looking across contexts, cultures and geographies, we bring together projects, practices and perspectives that question familiar narratives and offer new ways of understanding how architecture shapes, and is shaped by, the world around us.
            </p>
          </motion.div>

          {/* Column 2: WHAT ARE WE YET TO QUESTION? */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          >
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-black mb-4">
              What are we yet to question?
            </h3>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-serif">
              At{" "}
              <a
                href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-black underline underline-offset-4 decoration-neutral-300 hover:decoration-black transition-colors"
              >
                People × Spaces
              </a>
              , we believe architectural conversations should go beyond familiar narratives and established ways of thinking. We curate projects that explore alternative approaches, challenge conventions and offer new possibilities for the built environment. Alongside these, our articles investigate emerging ideas, overlooked perspectives and questions that deserve closer attention. Rather than simply presenting what is being built, we examine what makes these approaches significant, what they bring to the conversation, and what they might make possible.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
