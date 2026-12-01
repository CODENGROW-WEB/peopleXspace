"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileHomeDropdownOpen, setMobileHomeDropdownOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnterHome = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setHomeDropdownOpen(true);
  };

  const handleMouseLeaveHome = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setHomeDropdownOpen(false);
    }, 180);
  };

  // Smooth in-page scrolling helper when already on the home page
  const scrollToSection = (id) => (e) => {
    if (pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleMobileScrollTo = (id) => (e) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const isHomeActive = pathname === "/";
  const isProjectsActive = pathname?.startsWith("/projects");
  const isArticlesActive = pathname?.startsWith("/articles");
  const isDiscourseActive = pathname?.startsWith("/discourse");

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-out border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm h-16 border-neutral-200/80"
          : "bg-white h-20 border-neutral-100"
      }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 flex items-center justify-between h-full">
        {/* Mobile View: Centered Logo + Hamburger on Right */}
        <div className="flex md:hidden items-center justify-between w-full">
          <div className="w-8" aria-hidden="true" />
          <Link href="/" className="flex items-center justify-center">
            <Image
              src="/images/people-x-spaces.png"
              alt="PeopleXSpaces Logo"
              width={180}
              height={28}
              className="h-6 w-auto object-contain"
              priority
            />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-800 hover:text-black focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Navigation: Left Links | Center Logo in between | Right Links */}
        <div className="hidden md:flex items-center justify-between w-full h-full">
          {/* Left Nav Group */}
          <div className="flex items-center gap-8 lg:gap-11 flex-1 justify-start">
            {/* 1. HOME with Dropdown (Projects & Articles) */}
            <div
              className="relative py-2"
              onMouseEnter={handleMouseEnterHome}
              onMouseLeave={handleMouseLeaveHome}
            >
              <div className="flex items-center gap-1 cursor-pointer">
                <Link
                  href="/"
                  className={`text-[12px] font-bold tracking-[0.2em] uppercase transition-colors duration-200 relative py-1 group ${
                    isHomeActive && !isArticlesActive && !isProjectsActive
                      ? "text-black"
                      : "text-neutral-700 hover:text-black"
                  }`}
                >
                  <span>HOME</span>
                  {/* Underline indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-black transition-all duration-300 ease-out ${
                      isHomeActive && !isArticlesActive && !isProjectsActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {/* Chevron icon */}
                <button
                  type="button"
                  onClick={() => setHomeDropdownOpen((prev) => !prev)}
                  aria-label="Toggle home dropdown"
                  className="p-0.5 text-neutral-500 hover:text-black transition-transform duration-200 focus:outline-none"
                >
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      homeDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {homeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-1 w-44 bg-white border border-neutral-150 shadow-xl rounded-sm py-2 z-50 backdrop-blur-md"
                  >
                    <Link
                      href="/projects"
                      onClick={() => setHomeDropdownOpen(false)}
                      className={`block px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                        isProjectsActive
                          ? "text-black bg-neutral-50 font-extrabold"
                          : "text-neutral-700 hover:text-black hover:bg-neutral-50"
                      }`}
                    >
                      Projects
                    </Link>
                    <Link
                      href="/articles"
                      onClick={() => setHomeDropdownOpen(false)}
                      className={`block px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                        isArticlesActive
                          ? "text-black bg-neutral-50 font-extrabold"
                          : "text-neutral-700 hover:text-black hover:bg-neutral-50"
                      }`}
                    >
                      Articles
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. DISCOURSE */}
            <Link
              href="/discourse"
              className={`text-[12px] font-bold tracking-[0.2em] uppercase transition-colors duration-200 relative py-1 group ${
                isDiscourseActive
                  ? "text-black"
                  : "text-neutral-700 hover:text-black"
              }`}
            >
              <span>DISCOURSE</span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-black transition-all duration-300 ease-out ${
                  isDiscourseActive ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          </div>

          {/* Center Logo in between Navbar: PeopleXSpaces */}
          <Link
            href="/"
            className="flex items-center justify-center group py-1 px-6 shrink-0"
          >
            <Image
              src="/images/people-x-spaces.png"
              alt="PeopleXSpaces Logo"
              width={220}
              height={34}
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                scrolled ? "h-6 sm:h-7" : "h-7 sm:h-8"
              }`}
              priority
            />
          </Link>

          {/* Right Nav Group */}
          <div className="flex items-center gap-8 lg:gap-11 flex-1 justify-end">
            {/* ABOUT US */}
            <Link
              href="/#about"
              onClick={scrollToSection("about")}
              className="text-[12px] font-bold tracking-[0.2em] uppercase text-neutral-700 hover:text-black transition-colors duration-200 relative py-1 group"
            >
              <span>ABOUT US</span>
              <span className="absolute bottom-0 left-0 h-[2px] bg-black transition-all duration-300 ease-out w-0 group-hover:w-full" />
            </Link>

            {/* 3x3 Grid Dots Icon */}
            <button
              aria-label="Open secondary menu"
              className="p-2 text-neutral-800 hover:text-black transition-transform hover:scale-110 duration-200 focus:outline-none"
            >
              <div className="grid grid-cols-3 gap-[3px] w-4 h-4">
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
                <span className="w-1 h-1 bg-current rounded-[0.5px]"></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-neutral-200 px-6 py-6 shadow-xl animate-fadeIn">
          <nav className="flex flex-col gap-3">
            {/* Mobile HOME with Accordion */}
            <div>
              <div className="flex items-center justify-between py-2">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-bold tracking-[0.2em] uppercase ${
                    isHomeActive && !isArticlesActive && !isProjectsActive
                      ? "text-black"
                      : "text-neutral-700 hover:text-black"
                  }`}
                >
                  HOME
                </Link>
                <button
                  onClick={() => setMobileHomeDropdownOpen((prev) => !prev)}
                  aria-label="Toggle home sub-links"
                  className="p-2 text-neutral-500 hover:text-black"
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      mobileHomeDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {mobileHomeDropdownOpen && (
                <div className="pl-4 flex flex-col gap-2.5 py-2 border-l-2 border-neutral-200 mt-1 mb-2">
                  <Link
                    href="/projects"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileHomeDropdownOpen(false);
                    }}
                    className={`text-xs font-bold tracking-[0.2em] uppercase py-1 ${
                      isProjectsActive
                        ? "text-black font-extrabold"
                        : "text-neutral-600 hover:text-black"
                    }`}
                  >
                    → Projects
                  </Link>
                  <Link
                    href="/articles"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileHomeDropdownOpen(false);
                    }}
                    className={`text-xs font-bold tracking-[0.2em] uppercase py-1 ${
                      isArticlesActive
                        ? "text-black font-extrabold"
                        : "text-neutral-600 hover:text-black"
                    }`}
                  >
                    → Articles
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile DISCOURSE */}
            <Link
              href="/discourse"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-bold tracking-[0.2em] uppercase py-2 ${
                isDiscourseActive
                  ? "text-black font-extrabold"
                  : "text-neutral-700 hover:text-black"
              }`}
            >
              DISCOURSE
            </Link>

            {/* Mobile ABOUT US (Direct in-page scroll, no subpages) */}
            <Link
              href="/#about"
              onClick={handleMobileScrollTo("about")}
              className="text-sm font-bold tracking-[0.2em] uppercase text-neutral-700 hover:text-black py-2"
            >
              ABOUT US
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
