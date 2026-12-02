"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

const teamMembers = [
  {
    id: "melissa-fernandes",
    name: "Ar. Melissa Fernandes",
    role: "Architect | Founder & Editor, People \u00D7 Spaces",
    image: "/images/team/melissa-fernandes.webp",
    bio: "An architect by training and a writer by curiosity, Melissa Fernandes is drawn to the stories hidden in buildings, streets and cities. Her interests move between architecture, urbanism and culture, often finding inspiration in the most unexpected places \u2014 an orange tree, a public square or the everyday life of a city. Through People \u00D7 Spaces, she follows these curiosities, questioning how we shape our surroundings and how they, in turn, shape us.",
    quote:
      "\u201CWhen I'm not writing, I'm probably catching a flight, planning my schedule for my next adventure or figuring out where to eat in a new city. I love meeting people, trying unfamiliar food and getting a glimpse into lives different from my own. A good book and a French press are my other constants.\u201D",
  },
  {
    id: "vedant-patil",
    name: "Ar. Vedant Patil",
    role: "Architect | Branding & Visual Communication",
    image: "/images/team/vedant-patil.webp",
    bio: "Trained as an architect, driven by a curiosity for all things creative, Vedant explores the intersection of architecture, branding and visual communication, with interests in brand strategy, digital storytelling and translating ideas into meaningful visual narratives that shape brand identities.",
    quote:
      "\u201CBeyond the drawing board, I am often found with a cup of coffee, watching sitcoms, occasionally reading a book or admiring little visual details around, from cloud formations and vibrant colours to beautiful landscapes.\u201D",
  },
  {
    id: "gauri-sharma",
    name: "Ar. Gauri Sharma",
    role: "Architect | Motion Graphics & Video Editor",
    image: "/images/team/gauri-sharma.webp",
    bio: "An architect and a creative enthusiast by passion, she enjoys exploring different forms of visual storytelling. With an interest in architecture, design and motion graphics, she brings together spatial thinking and visual creativity to communicate ideas in unique ways.",
    quote:
      "\u201CBeyond plans, drawings and site coordination, I enjoy exploring ideas through books, learning new skills and following the occasional creative rabbit hole.\u201D",
  },
];

function TeamFlipCard({ member, index }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group [perspective:1200px] h-[490px] sm:h-[520px] w-full cursor-pointer"
      onClick={() => setIsFlipped((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${member.name} \u2014 ${member.role}. Hover or tap to read bio.`}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)] ${isFlipped ? "[transform:rotateY(180deg)]" : ""
          }`}
      >
        {/* Front Face: Portrait Photo + Name & Role */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl border border-neutral-200/80 bg-white overflow-hidden shadow-xs flex flex-col">
          <div className="relative flex-1 w-full overflow-hidden bg-neutral-100">
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>

          <div className="p-5 sm:p-6 bg-white border-t border-neutral-100 flex items-end justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-black">
                {member.name}
              </h2>
              <p className="text-xs text-neutral-500 mt-1">{member.role}</p>
            </div>
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full bg-neutral-100 text-neutral-500 flex items-center justify-center shrink-0"
            >
              <RotateCw size={13} />
            </span>
          </div>
        </div>

        {/* Back Face: Full Bio + Quote */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-7 shadow-sm flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-black">
                  {member.name}
                </h2>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mt-1">
                  {member.role}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center shrink-0"
              >
                <RotateCw size={13} />
              </span>
            </div>

            <div className="w-10 h-[1px] bg-neutral-300 my-4" />

            <p className="text-[13px] sm:text-sm text-neutral-700 font-serif leading-[1.55]">
              {member.bio}
            </p>
          </div>

          <p className="text-xs sm:text-[13px] italic font-serif text-[#CA8A04] leading-[1.5] pt-4 mt-4 border-t border-neutral-200/80">
            {member.quote}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutContent() {
  return (
    <section className="w-full bg-[#fafafa] text-neutral-900 pt-14 sm:pt-20 pb-24 sm:pb-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Top Editorial Introduction (Matching Mockup Aesthetic) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black leading-none mb-6 sm:mb-8">
            ABOUT US
          </h1>

          <p className="text-neutral-600 font-serif text-base sm:text-lg md:text-[18px] leading-relaxed">
            Through architectural projects, critical essays and conversations with
            architects, designers, urbanists and writers,{" "}
            <a
              href="https://www.instagram.com/peoplexspaces?fqnt=MXQ4bmM0dXIyYTJrag%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-black underline underline-offset-4 decoration-neutral-300 hover:decoration-black transition-colors"
            >
              People &times; Spaces
            </a>{" "}
            is an independent publication exploring architecture, urbanism and
            the cultural and social forces that shape the spaces we inhabit. A
            collective of curious minds exploring the ideas, people and
            perspectives that shape how we design, build and inhabit our world.
          </p>
        </motion.div>

        {/* The Team Heading + 3-Column Team Flip Cards */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black leading-none mt-14 sm:mt-16 mb-8 sm:mb-10"
        >
          THE TEAM
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {teamMembers.map((member, index) => (
            <TeamFlipCard key={member.id} member={member} index={index} />
          ))}
        </div>

        {/* Send Us a Message Section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 sm:mt-24 rounded-2xl border border-neutral-200/80 bg-white p-8 sm:p-12 shadow-xs"
        >
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mb-5">
              Send Us a Message
            </h2>
            <p className="text-neutral-600 font-serif text-base sm:text-lg leading-relaxed mb-4">
              Have a project, an idea, a perspective or simply something you’d
              like to discuss? We’d love to hear from you. Whether you’re
              interested in contributing, collaborating or starting a
              conversation, drop us a line.
            </p>
            <p className="text-neutral-900 font-serif italic text-base sm:text-lg leading-relaxed mb-8">
              Good conversations can start anywhere. Let’s start one here.
            </p>
            <a
              href="mailto:contact@peoplexspaces.com"
              className="inline-flex items-center gap-2.5 bg-[#EAB308] text-white hover:bg-[#CA8A04] transition-colors text-xs font-bold uppercase tracking-[0.2em] px-6 py-3.5 shadow-sm"
            >
              <span>contact@peoplexspaces.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
