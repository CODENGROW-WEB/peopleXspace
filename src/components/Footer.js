"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const newsItems = [
    {
      date: "October 12, 2021",
      title: "INTERNATIONAL WORLD",
      href: "#",
    },
    {
      date: "October 12, 2021",
      title: "THE 5TH WORLD LIBRARY",
      href: "#",
    },
    {
      date: "October 12, 2021",
      title: "EXTENSIONS OF MEDIA",
      href: "#",
    },
  ];

  return (
    <footer className="relative w-full bg-[#0d0d0d] text-white pt-20 pb-12 overflow-hidden border-t border-neutral-900">


      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-14 pb-16">
          {/* Column 1: Brand & Bio */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="inline-block group">
              <Image
                src="/images/people-x-spaces-light.png"
                alt="PeopleXSpaces Logo"
                width={200}
                height={31}
                className="h-7 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>

            <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed max-w-xs">
              Showcase your architecture and your magnificent interior design
              with the Brøk WP theme.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-neutral-400">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/peoplexspaces/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href="mailto:contact@peoplexspaces.com"
                aria-label="Email"
                className="hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: CONTACT */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              CONTACT
            </h4>

            <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed">
              Feel free to visit our consultation office or contact us for
              further information.
            </p>

            <div className="flex flex-col gap-1 text-xs sm:text-[13px] text-neutral-400 mt-2">
              <a
                href="tel:0123456789"
                className="hover:text-white transition-colors"
              >
                Tel: +(012) 345 6789
              </a>
              <a
                href="mailto:contact@peoplexspaces.com"
                className="hover:text-white transition-colors"
              >
                contact@peoplexspaces.com
              </a>
              <span>7524 14th Avenue NY</span>
            </div>
          </div>

          {/* Column 3: NEWS */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              NEWS
            </h4>

            <div className="flex flex-col gap-4">
              {newsItems.map((news, i) => (
                <div key={i} className="group">
                  <span className="block text-[11px] text-neutral-500 mb-0.5">
                    {news.date}
                  </span>
                  <Link
                    href={news.href}
                    className="text-xs font-bold uppercase tracking-wider text-white hover:text-neutral-300 transition-colors leading-snug"
                  >
                    {news.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: INSTAGRAM */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              INSTAGRAM
            </h4>

            <div className="mt-1">
              <a
                href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-black px-4 py-2.5 rounded text-xs font-semibold shadow-md transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current text-black" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Follow on Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 border-t border-neutral-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
          <p className="text-[11px] sm:text-xs text-neutral-500 text-center sm:text-left w-full">
            © 2021 Qode Interactive, All Rights Reserved
          </p>

          {/* Scroll to Top Arrow & Curve */}
          <div className="absolute right-0 bottom-0 sm:bottom-4 flex flex-col items-center">
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="text-white hover:text-neutral-400 p-2 focus:outline-none transition-colors"
            >
              <ArrowUp size={16} />
            </button>
            <svg
              width="18"
              height="20"
              viewBox="0 0 18 20"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              className="translate-x-1"
            >
              <path d="M2 2 C12 6, 14 14, 10 18" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
