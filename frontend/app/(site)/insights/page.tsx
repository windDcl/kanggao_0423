import { ArticleCard } from "@/components/ArticleCard";
import { getInsights } from "@/lib/api";

export const metadata = {
  title: "专业资讯",
  description: "阅读康高律师事务所最新专业资讯与观察。",
};

export default async function InsightsPage() {
  const insights = await getInsights();
  return (
    <main className="page-shell">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Insights</span>
          <h1 className="page-title">专业资讯</h1>
          <p className="page-summary">围绕企业治理、争议解决、合规与交易实务输出持续观察。</p>
        </div>
        {insights.map((article) => (
          <ArticleCard article={article} href={`/insights/${article.slug}`} key={article.id} />
        ))}
      </section>
    </main>
  );
}
