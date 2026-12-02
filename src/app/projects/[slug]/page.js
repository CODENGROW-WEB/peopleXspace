import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleDetailView from "@/components/article/ArticleDetailView";
import { articles, getArticleBySlug } from "@/data/articles";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  return {
    title: `${article.cardTitle} — People × Spaces`,
    description: article.heroSubtitle || article.cardDescription,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Dynamic Project Detail View */}
      <main className="flex-1 flex flex-col">
        <ArticleDetailView
          article={article}
          backHref="/projects"
          backLabel="BACK TO PROJECTS"
        />
      </main>

      {/* 3. Comprehensive Footer */}
      <Footer />
    </div>
  );
}
