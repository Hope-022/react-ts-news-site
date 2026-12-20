import { Link, useParams } from "react-router";
import { useArticle } from "../hooks/useArticle";
import { getCategoryLabel } from "../config/categories";
import { timeAgo } from "../utils/timeAgo";
import { BookmarkButton } from "../components/article/BookmarkButton";
import { useBookmarks } from "../hooks/useBookmarks";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { ShareButtons } from "../components/article/ShareButtons";

export function ArticlePage() {
  const { slug } = useParams();
  const { data: article, isLoading, isError } = useArticle(slug);
  useDocumentTitle(article?.title);
  const { isSaved, toggle } = useBookmarks();
  if (isLoading) return <p className="p-4">Loading story...</p>;
  if (isError) return <p className="p-4 text-vermilion-deep">Could not load this story.</p>;
  if (!article) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-6">
        <p>Story not found.</p>
        <Link to="/" className="text-bottle underline">Back to home</Link>
      </main>
    );
  }

  const categoryLabel = getCategoryLabel(article.category);

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <p className="text-xs text-bottle/75">
        <Link to="/" className="hover:underline">Home</Link> / {categoryLabel}
      </p>
      <span className="mt-4 block text-xs font-bold uppercase text-vermilion-deep">
        {categoryLabel}
      </span>
      <h1 className="mt-1 text-3xl font-bold leading-tight">{article.title}</h1>
      <p className="mt-3 text-lg text-bottle/75">{article.excerpt}</p>
    <div className="mt-4 flex items-center justify-between border-y border-bottle/20 py-3">
  <p className="text-sm text-bottle/75">
    By {article.author} · {timeAgo(article.publishedAt)}
  </p>
        <div className="mt-4">
        <ShareButtons title={article.title} url={window.location.href} />
      </div>
  <BookmarkButton
    isSaved={isSaved(article.slug)}
    onToggle={() => toggle(article.slug)}
  />
</div>
      <div className="mt-6 h-64 rounded-lg bg-bottle/10" />
      <p className="mt-6 leading-relaxed">{article.body}</p>
    </main>
  );
}