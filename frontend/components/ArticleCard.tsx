import Link from "next/link";

import { formatDate, resolveAssetUrl } from "@/lib/format";
import type { InsightArticle, ResearchArticle } from "@/types";

import styles from "@/components/ArticleCard.module.css";

type ArticleCardProps = {
  article: InsightArticle | ResearchArticle;
  href: string;
  coverUrl?: string | null;
};

export function ArticleCard({ article, href, coverUrl }: ArticleCardProps) {
  const asset = coverUrl ?? ("cover_image_url" in article ? article.cover_image_url : null);
  return (
    <Link className={styles.card} href={href}>
      <div className={styles.coverWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={article.title} className={styles.cover} src={resolveAssetUrl(asset) || "/images/placeholder-cover.svg"} />
      </div>
      <div>
        <span className={styles.date}>{formatDate(article.published_at)}</span>
        <h3 className={styles.title}>{article.title}</h3>
        <p className={styles.excerpt}>{article.excerpt}</p>
      </div>
    </Link>
  );
}
