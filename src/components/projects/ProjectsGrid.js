"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/articles";

export default function ProjectsGrid({ title = "PROJECTS", basePath = "/articles" }) {
  return (
    <section className="w-full bg-white text-neutral-900 pt-12 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-black leading-none">
            {title}
          </h1>
        </div>

        {/* 3-Column Cards Grid (Matching Uploaded Image) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 items-start">
          {articles.map((item, idx) => {
            const itemHref = `${basePath}/${item.slug}`;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col group cursor-pointer"
              >
                <Link href={itemHref} className="flex flex-col">
                  {/* Card Image */}
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100">
                    <Image
                      src={item.cardImage}
                      alt={item.cardTitle}
                      fill
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Subtle hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />

                    {/* Arrow hover badge */}
                    <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                      <ArrowUpRight size={16} className="text-black" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col mt-4">
                    {/* Title */}
                    <h2 className="text-base sm:text-lg md:text-[19px] font-bold text-neutral-950 group-hover:text-black leading-snug tracking-tight transition-colors">
                      {item.cardTitle}
                    </h2>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-neutral-600 font-serif leading-relaxed mt-2 line-clamp-2">
                      {item.cardDescription}
                    </p>

                    {/* Metadata: Date | By Author */}
                    <div className="mt-4 text-[10px] sm:text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                      <span>{item.cardDate}</span>
                      <span className="mx-2">|</span>
                      <span>BY {item.cardAuthor}</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
