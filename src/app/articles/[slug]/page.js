import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles } from "@/data/articles";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export const metadata = {
  title: "Coming Soon — People × Spaces",
  description:
    "Upcoming essays, interviews, and editorial stories from People × Spaces.",
};

export default function ArticleDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Coming Soon Article View */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 sm:px-10 py-28 sm:py-36 text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-neutral-400 mb-4">
            ARTICLES
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-black leading-none mb-6">
            COMING SOON
          </h1>
          <p className="text-neutral-600 font-serif text-base sm:text-lg leading-relaxed mb-10">
            This editorial piece and its related stories are currently in progress and will be published soon.
          </p>
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-black border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>BACK TO ARTICLES</span>
          </Link>
        </div>
      </main>

      {/* 3. Comprehensive Footer */}
      <Footer />
    </div>
  );
}
