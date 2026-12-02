import Navbar from "@/components/Navbar";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Articles — People × Spaces",
  description:
    "Explore our upcoming essays, interviews, and stories on architecture, people, place, and culture.",
};

export default function ArticlesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Main Articles Grid (Coming Soon state) */}
      <main className="flex-1 flex flex-col">
        <ProjectsGrid title="ARTICLES" basePath="/articles" comingSoon />
      </main>

      {/* 3. Comprehensive Footer */}
      <Footer />
    </div>
  );
}
