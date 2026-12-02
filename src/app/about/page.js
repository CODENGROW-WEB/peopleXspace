import Navbar from "@/components/Navbar";
import AboutContent from "@/components/about/AboutContent";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us — People × Spaces",
  description:
    "People × Spaces is an independent publication exploring architecture, urbanism and the cultural and social forces that shape the spaces we inhabit.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-neutral-900 selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <AboutContent />
      </main>
      <Footer />
    </div>
  );
}
