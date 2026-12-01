"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowDown } from "lucide-react";

export default function ArticleHeader() {
  const metadata = [
    { label: "ARCHITECT", value: "Thea Petersen" },
    { label: "CLIENT", value: "Qode Interactive" },
    { label: "LOCATION", value: "Lisabon, Portugal" },
    { label: "DATE", value: "November 10, 2021" },
    { label: "CATEGORY", value: "Structure" },
  ];

  return (
    <section className="relative w-full bg-white">
      {/* Featured Hero Project Image */}
      <div className="relative w-full h-[55vh] sm:h-[70vh] md:h-[82vh] overflow-hidden bg-neutral-100">
        <Image
          src="/images/lux-hero.jpg"
          alt="Luxurious Space - Cyclist by modern architectural curved facade"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />



        {/* Next / Prev Project Navigation Arrows on Right Edge */}
        <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
          <button
            aria-label="Previous project"
            className="p-1.5 text-neutral-800 hover:text-black hover:scale-110 transition-transform focus:outline-none"
          >
            <ArrowUp size={16} />
          </button>
          <button
            aria-label="Next project"
            className="p-1.5 text-neutral-800 hover:text-black hover:scale-110 transition-transform focus:outline-none"
          >
            <ArrowDown size={16} />
          </button>
        </div>

        {/* Decorative Curved Stroke on bottom right */}
        <div className="absolute right-4 sm:right-8 bottom-3 z-10 pointer-events-none">
          <svg
            width="20"
            height="26"
            viewBox="0 0 20 26"
            fill="none"
            stroke="black"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M2 2 C14 8, 16 18, 12 24" />
          </svg>
        </div>
      </div>

      {/* Project Title, Description & Metadata Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-16 sm:pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading and Overview Paragraph */}
          <div className="lg:col-span-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-black leading-none mb-8">
              LUXURIOUS SPACE
            </h1>
            <p className="text-neutral-500 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
              Maecenas accumsan lacus vel facilisis volutpat est velit. Lectus
              magna fringilla urna porttitor rhoncus dolor purus non enim.
              Molestie a iaculis at erat pellentesque adipiscing commodo purus.
              Sit amet volutpat mauris consequat nunc cradi. Pellentesque est
              ullamcorper dignissim tincidunt lobortis feugiat. Tristique
              senectus netus et fames malesuada. Velit id aliquet sagittis id
              consectetur purus ut faucibus pulvinar. Libero consectetur nisl
              faucibus tincidunt eget. Sem integer vitae just eget magna iaculis
              fermentum eu non donne do sed in.
            </p>
          </div>

          {/* Right Column: Project Metadata */}
          <div className="lg:col-span-4 flex flex-col gap-3.5 text-xs border-t lg:border-t-0 pt-6 lg:pt-2 border-neutral-100">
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
          </div>
        </div>
      </div>
    </section>
  );
}
