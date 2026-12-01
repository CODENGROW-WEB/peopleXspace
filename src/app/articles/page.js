import Navbar from "@/components/Navbar";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Articles — Brøk Architecture & Design",
  description:
    "Explore our latest essays, interviews, and stories on contemporary Indian and international architecture.",
};

export default function ArticlesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Main Articles Grid (Same design as Projects page) */}
      <main className="flex-1 flex flex-col">
        <ProjectsGrid title="ARTICLES" basePath="/articles" />
      </main>

      {/* 3. Comprehensive Footer */}
      <Footer />
    </div>
  );
}
