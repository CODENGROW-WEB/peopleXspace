import Image from "next/image";

export default function ArticleStory() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 px-6 sm:px-10 lg:px-16 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative Content */}
          <div className="lg:col-span-7">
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
                floating switch panels, sandstone-inspired textures, woven metal
                detailing and slim four-poster beds designed to preserve
                uninterrupted views of the landscape. A playful washroom pairs
                dusky pink walls with a dark, tactile vanity, a curved mirror and
                sculptural lighting. The exterior deck includes a pool,
                enhancing the feeling of watching a Bali sunset.
              </p>
            </div>
          </div>

          {/* Right Column: Foyer Photo and Caption */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-100">
              <Image
                src="/images/article/foyer.jpg"
                alt="First-floor foyer with Bali-sourced artwork"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <p className="mt-3 text-[11px] text-neutral-400 font-serif leading-tight">
              The first-floor foyer pairs customised seating with a coffee table
              and Bali-sourced artwork; Photography by Ishita Sitwala
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
