import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleContent from "@/components/article/ArticleContent";
import { articles } from "@/data/articles";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export const metadata = {
  title: "Luxurious Space — Brøk Architecture & Design",
  description:
    "A dialogue between tropical design traditions: Ahmedabad retreat by R+R Architects.",
};

export default function ProjectDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Exact previous article/project content */}
      <main className="flex-1 flex flex-col">
        <ArticleContent />
      </main>

      {/* 3. Comprehensive Footer */}
      <Footer />
    </div>
  );
}
