import { ArticleCard } from "@/components/ArticleCard";
import { getResearch } from "@/lib/api";

export const metadata = {
  title: "专业研究",
  description: "阅读康高律师事务所的深度研究与长文本内容。",
};

export default async function ResearchPage() {
  const research = await getResearch();
  return (
    <main className="page-shell">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Research</span>
          <h1 className="page-title">专业研究</h1>
          <p className="page-summary">更稳定、更深入的研究文本，用于承接机构级的专业判断。</p>
        </div>
        {research.map((article) => (
          <ArticleCard article={article} href={`/research/${article.slug}`} key={article.id} coverUrl="/images/placeholder-cover.svg" />
        ))}
      </section>
    </main>
  );
}
