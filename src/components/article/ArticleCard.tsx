import type { Article } from "../../types/article";
import { timeAgo } from "../../utils/timeAgo";
import { Link } from "react-router"; 
import { getCategoryLabel } from "../../config/categories";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const categoryLabel = getCategoryLabel(article.category);

  return (
    <article className="flex flex-col gap-2">
      {article.imageUrl ? (
        <img
          src={article.imageUrl}
          alt={article.title}
          className="h-36 w-full rounded-lg object-cover"
        />
      ) : (
        <div className="h-36 rounded-lg bg-bottle/10" />
      )}
      <span className="text-xs font-bold uppercase text-vermilion-deep">{categoryLabel}</span>
<h3 className="text-base font-semibold leading-snug">
  <Link to={`/article/${article.slug}`} className="hover:underline">
    {article.title}
  </Link>
</h3>
      <p className="text-xs text-bottle/75">{timeAgo(article.publishedAt)}</p>
    </article>
  );
}