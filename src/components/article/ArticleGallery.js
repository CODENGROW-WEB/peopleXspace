"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ArticleGallery() {
  const scrollRef = useRef(null);

  const items = [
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

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full bg-white py-16 sm:py-24 px-6 sm:px-10 lg:px-16 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto">
        {/* Scrollable / Responsive Gallery Grid */}
        <div
          ref={scrollRef}
          className="flex gap-6 sm:gap-8 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
        >
          {items.map((item, index) => (
            <div
              key={index}
              className="min-w-[280px] sm:min-w-[340px] md:min-w-[380px] flex-1 snap-start flex flex-col"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100">
                <Image
                  src={item.image}
                  alt={`Architecture gallery slide ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 80vw, 33vw"
                />
              </div>
              <p className="mt-3 text-[11px] text-neutral-400 font-serif leading-tight">
                {item.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <button
            onClick={() => scroll("left")}
            aria-label="Previous gallery slide"
            className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-colors focus:outline-none"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Next gallery slide"
            className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:text-black hover:border-black transition-colors focus:outline-none"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
