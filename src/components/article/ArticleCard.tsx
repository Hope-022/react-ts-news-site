import { Link } from "react-router";
import type { Article } from "../../types/article";
import { getCategoryLabel } from "../../config/categories";
import { timeAgo } from "../../utils/timeAgo";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const categoryLabel = getCategoryLabel(article.category);

  return (
    <article className="flex gap-3 sm:flex-col sm:gap-2">
      {article.imageUrl ? (
        <img
          src={article.imageUrl}
          alt={article.title}
          className="h-20 w-28 shrink-0 rounded-lg object-cover sm:h-36 sm:w-full"
        />
      ) : (
        <div className="h-20 w-28 shrink-0 rounded-lg bg-bottle/10 sm:h-36 sm:w-full" />
      )}
      <div className="min-w-0">
        <span className="text-xs font-bold uppercase text-vermilion-deep">{categoryLabel}</span>
        <h3 className="mt-0.5 text-base font-semibold leading-snug">
          <Link to={`/article/${article.slug}`} className="hover:underline">
            {article.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-bottle/75">{timeAgo(article.publishedAt)}</p>
      </div>
    </article>
  );
}