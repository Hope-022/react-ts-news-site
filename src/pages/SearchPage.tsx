import type { ChangeEvent, ReactNode } from "react";
import { ArticleCard } from "../components/article/ArticleCard";
import { useSearchArticles } from "../hooks/useSearchArticles";
import { useUrlQuery } from "../hooks/useUrlQuery";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function SearchPage() {
  const { text, query, setSearchText, isWaiting } = useUrlQuery();
  useDocumentTitle(query ? `Search: ${query}` : "Search");
  const { data: results, isLoading, isError } = useSearchArticles(query);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchText(event.target.value);
  }

  let content: ReactNode;
  if (text.trim() === "") {
    content = (
      <p className="text-bottle/75">Type to search stories, authors or categories.</p>
    );
  } else if (isWaiting || isLoading) {
    content = <p className="text-bottle/75">Searching...</p>;
  } else if (isError || !results) {
    content = <p className="text-vermilion-deep">Could not search right now.</p>;
  } else if (results.length === 0) {
    content = (
      <p>
        No stories found for <strong>{query}</strong>.
      </p>
    );
  } else {
    content = (
      <>
        <p className="text-sm text-bottle/75">
          {results.length} {results.length === 1 ? "story" : "stories"} found for{" "}
          <strong>{query}</strong>
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold">Search</h1>
      <input
        type="search"
        value={text}
        onChange={handleChange}
        placeholder="Search stories, authors, categories..."
        aria-label="Search stories"
        autoFocus
        className="mt-4 w-full rounded-md border border-bottle/20 px-4 py-3 text-base focus:border-bottle focus:outline-none"
      />
      <div className="mt-6" aria-live="polite">
        {content}
      </div>
    </main>
  );
}