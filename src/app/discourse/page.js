import Navbar from "@/components/Navbar";
import DiscourseContent from "@/components/discourse/DiscourseContent";
import Footer from "@/components/Footer";

export const metadata = {
  title: "The Discourse — People × Spaces",
  description:
    "The Discourse brings together architects, designers, urbanists, writers, and researchers to explore questions at the intersection of people and the built environment.",
};

export default function DiscoursePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Main Discourse Content */}
      <main className="flex-1 flex flex-col">
        <DiscourseContent />
      </main>

      {/* 3. Comprehensive Footer */}
      <Footer />
    </div>
  );
}
