"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

function PortfolioCard({ item, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer"
    >
      <div className={`relative w-full ${item.aspect} overflow-hidden bg-neutral-100`}>
        <Image
          src={item.image}
          alt={item.category}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Subtle dark tint on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
      </div>
      <div className="mt-4">
        <p className="text-sm text-neutral-500 italic font-serif transition-colors group-hover:text-black">
          {item.category}
        </p>
      </div>
    </motion.div>
  );
}

export default function PortfolioGrid() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const leftItems = [
    {
      category: "Material Innovation",
      image: "/images/port-1.webp",
      aspect: "aspect-[4/5]",
    },
  ];

  const rightItems = [
    {
      category: "Social Infrastructure",
      image: "/images/port-2.webp",
      aspect: "aspect-[4/5]",
    },
    {
      category: "Urban Public Space",
      image: "/images/port-3.webp",
      aspect: "aspect-[4/5]",
    },
  ];

  return (
    <section id="projects" className="relative w-full bg-white pb-24 md:pb-32 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Asymmetrical 2-Column Masonry */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-14 lg:gap-20">
            {leftItems.map((item, idx) => (
              <PortfolioCard key={item.category} item={item} delay={idx * 0.15} />
            ))}
          </div>

          {/* Right Column (Staggered offset) */}
          <div className="flex flex-col gap-14 lg:gap-20 md:pt-16">
            {rightItems.map((item, idx) => (
              <PortfolioCard key={item.category} item={item} delay={idx * 0.15 + 0.1} />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Scroll to Top & Decorative Curve on Right Edge */}
      <div className="absolute right-4 sm:right-8 bottom-8 flex flex-col items-center gap-1 z-20">
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-8 h-8 bg-black text-white hover:bg-neutral-800 hover:-translate-y-1 transition-all flex items-center justify-center shadow-md focus:outline-none"
        >
          <ArrowUp size={16} />
        </button>
        {/* Curved accent mark */}
        <svg
          width="20"
          height="24"
          viewBox="0 0 20 24"
          fill="none"
          stroke="black"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="translate-x-1"
        >
          <path d="M2 2 C14 8, 16 16, 12 22" />
        </svg>
      </div>
    </section>
  );
}
