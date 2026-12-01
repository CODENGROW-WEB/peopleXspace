import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import VideoBanner from "@/components/VideoBanner";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Top Header / Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* 2. Full-width Architecture Hero with Interactive Slider */}
        <HeroSlider />

        {/* 3. Over 10 Years In The Game Section */}
        <AboutSection />

        {/* 4. Asymmetrical Masonry Portfolio Grid */}
        <PortfolioGrid />

        {/* 5. Minimalist Architecture Video Banner */}
        <VideoBanner />

        {/* 6. Testimonial / Quote Carousel */}
        <Testimonials />
      </main>

      {/* 7. Comprehensive 4-Column Dark Footer */}
      <Footer />
    </div>
  );
}
