export default function ArticleQuote() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 px-6 sm:px-10 lg:px-16 border-t border-neutral-100">
      <div className="max-w-4xl mx-auto">
        <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif text-neutral-800 leading-snug tracking-tight font-normal">
          &ldquo;Rather than replicating Balinese design, the project
          reinterprets its essence within a contemporary Indian context,
          creating a dialogue between two tropical design traditions&rdquo;
        </blockquote>
        <p className="mt-4 text-xs sm:text-sm font-serif italic text-neutral-500">
          Ramesh Lohar
        </p>
      </div>
    </section>
  );
}
