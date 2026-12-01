import Navbar from "@/components/Navbar";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Projects — Brøk Architecture & Design",
  description:
    "Explore our featured architectural retreats, residential pavilions, and interior craft residences.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Main Projects Content */}
      <main className="flex-1 flex flex-col">
        <ProjectsGrid />
      </main>

      {/* 3. Comprehensive Footer */}
      <Footer />
    </div>
  );
}
