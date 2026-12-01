"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ArticleContent() {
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

  const galleryItems = [
    {
      image: "/images/article/carousel-1.jpg",
      caption:
        "A sculptural head finds a perch in the vestibule, beside a fluted black screen and Haruma furniture that frame the view beyond; Photography by Ishita Sitwala",
    },
    {
      image: "/images/article/carousel-2.jpg",
      caption:
        "A billiard table takes centre stage beneath the dramatic pitched ceiling, with glazed openings drawing the garden into the room; Photography by Ishita Sitwala",
    },
    {
      image: "/images/article/carousel-3.jpg",
      caption:
        "Sunlight filters through the glazing onto the dining table, where Haruma chairs sit against a backdrop of warm timber and marble; Photography by Ishita Sitwala",
    },
  ];

  const metadata = [
    { label: "ARCHITECT", value: "Thea Petersen" },
    { label: "CLIENT", value: "Qode Interactive" },
    { label: "LOCATION", value: "Lisabon, Portugal" },
    { label: "DATE", value: "November 10, 2021" },
    { label: "CATEGORY", value: "Structure" },
  ];

  return (
    <article className="w-full bg-white text-neutral-900 pb-20 overflow-hidden">
      {/* ============================================================== */}
      {/* 1. TOP SECTION: LUXURIOUS SPACE HERO & METADATA               */}
      {/* ============================================================== */}

      {/* Featured Full-Width Cyclist Image (Touches both sides edge-to-edge) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full mb-12 sm:mb-16"
      >
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/10] min-h-[440px] sm:min-h-[520px] lg:min-h-[640px] overflow-hidden bg-neutral-100 group">
          <Image
            src="/images/lux-hero.jpg"
            alt="Luxurious Space - Cyclist in front of modern architectural facade"
            fill
            priority
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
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

      {/* LUXURIOUS SPACE Headline, Description & Metadata Grid */}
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
                LUXURIOUS SPACE
              </motion.h1>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-neutral-500 text-sm sm:text-[15px] leading-relaxed max-w-2xl font-serif"
            >
              Maecenas accumsan lacus vel facilisis volutpat est velit. Lectus
              magna fringilla urna porttitor rhoncus dolor purus non enim.
              Molestie a iaculis at erat pellentesque adipiscing commodo purus.
              Sit amet volutpat mauris consequat nunc cradi. Pellentesque est
              ullamcorper dignissim tincidunt lobortis feugiat. Tristique
              senectus netus et fames malesuada. Velit id aliquet sagittis id
              consectetur purus ut faucibus pulvinar. Libero consectetur nisl
              faucibus tincidunt eget. Sem integer vitae just eget magna
              iaculis fermentum eu non donne do sed in.
            </motion.p>
          </div>

          {/* Right Column: Project Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-4 flex flex-col gap-3.5 text-xs border-t lg:border-t-0 pt-6 lg:pt-2 border-neutral-100"
          >
            {metadata.map((item) => (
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
      {/* 2. MIDDLE SECTION: EDITORIAL PULL QUOTE BY RAMESH LOHAR        */}
      {/* ============================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-14 border-t border-neutral-100"
      >
        <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-[24px] font-serif text-neutral-800 leading-[1.35] tracking-normal max-w-2xl">
          &ldquo;Rather than replicating Balinese design, the project
          reinterprets its essence within a contemporary Indian context,
          creating a dialogue between two tropical design traditions&rdquo;
        </blockquote>
        <p className="mt-3 text-xs sm:text-sm font-serif italic text-neutral-500">
          Ramesh Lohar
        </p>
      </motion.div>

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
            src="/images/lux-hero.jpg"
            alt="Luxurious Space - Cyclist in front of modern architectural facade"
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
      </motion.div>

      {/* ============================================================== */}
      {/* 3. BALI AT YOUR DOORSTEP FEATURE STORY                         */}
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
              BALI AT YOUR DOORSTEP
            </h2>

            <div className="flex flex-col gap-6 text-sm sm:text-[15px] font-serif text-neutral-600 leading-relaxed">
              <p>
                The 6,000 sq ft retreat on the outskirts of Ahmedabad with its
                ochre facade and sculptural artworks from Bali set the tone at
                the entrance. The living room, enveloped in shades of black,
                features a timber pitched roof that offers expansive views of the
                serene landscape. A colour palette of taupe, charcoal and warm
                wood keeps the room understated, allowing sculptural elements —
                such as the clustered coffee tables and striking pendant light —
                to add visual interest.
              </p>

              <p>
                Light installations evoke the picturesque floating boats, while
                the open-plan kitchen creates a resort-like experience that
                connects the living, kitchen and dining areas. Each of the four
                bedrooms possesses its own architectural identity, featuring
                floating switch panels, sandstone-inspired textures, woven
                metal detailing and slim four-poster beds designed to preserve
                uninterrupted views of the landscape. A playful washroom pairs
                dusky pink walls with a dark, tactile vanity, a curved mirror and
                sculptural lighting. The exterior deck includes a pool,
                enhancing the feeling of watching a Bali sunset.
              </p>
            </div>
          </motion.div>

          {/* Right Foyer Image Column with Caption */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100 group">
              <Image
                src="/images/article/foyer.jpg"
                alt="The first-floor foyer with Bali-sourced artwork"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <p className="mt-3 text-[11px] text-neutral-400 font-serif leading-tight">
              The first-floor foyer pairs customised seating with a coffee
              table and Bali-sourced artwork; Photography by Ishita Sitwala
            </p>
          </motion.div>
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
            src="/images/lux-hero.jpg"
            alt="Luxurious Space - Cyclist in front of modern architectural facade"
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
      </motion.div>

      {/* BALI AT YOUR DOORSTEP FEATURE STORY (Repeated) */}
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
              BALI AT YOUR DOORSTEP
            </h2>

            <div className="flex flex-col gap-6 text-sm sm:text-[15px] font-serif text-neutral-600 leading-relaxed">
              <p>
                The 6,000 sq ft retreat on the outskirts of Ahmedabad with its
                ochre facade and sculptural artworks from Bali set the tone at
                the entrance. The living room, enveloped in shades of black,
                features a timber pitched roof that offers expansive views of the
                serene landscape. A colour palette of taupe, charcoal and warm
                wood keeps the room understated, allowing sculptural elements —
                such as the clustered coffee tables and striking pendant light —
                to add visual interest.
              </p>

              <p>
                Light installations evoke the picturesque floating boats, while
                the open-plan kitchen creates a resort-like experience that
                connects the living, kitchen and dining areas. Each of the four
                bedrooms possesses its own architectural identity, featuring
                floating switch panels, sandstone-inspired textures, woven
                metal detailing and slim four-poster beds designed to preserve
                uninterrupted views of the landscape. A playful washroom pairs
                dusky pink walls with a dark, tactile vanity, a curved mirror and
                sculptural lighting. The exterior deck includes a pool,
                enhancing the feeling of watching a Bali sunset.
              </p>
            </div>
          </motion.div>

          {/* Right Foyer Image Column with Caption */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100 group">
              <Image
                src="/images/article/foyer.jpg"
                alt="The first-floor foyer with Bali-sourced artwork"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <p className="mt-3 text-[11px] text-neutral-400 font-serif leading-tight">
              The first-floor foyer pairs customised seating with a coffee
              table and Bali-sourced artwork; Photography by Ishita Sitwala
            </p>
          </motion.div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. HORIZONTAL ARCHITECTURE GALLERY CAROUSEL                     */}
      {/* ============================================================== */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-8 border-t border-neutral-100">
        <div
          ref={scrollRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start"
        >
          {galleryItems.map((item, index) => (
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
    </article>
  );
}
