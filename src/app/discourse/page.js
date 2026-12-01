import Navbar from "@/components/Navbar";
import DiscourseContent from "@/components/discourse/DiscourseContent";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Discourse — Brøk Architecture & Design",
  description:
    "Architectural discourse, minimal home design, and critical reflections from industry leaders.",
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
