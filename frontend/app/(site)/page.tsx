import { resolveAssetUrl } from "@/lib/format";
import { Button } from "@/components/Button";
import { ArticleCard } from "@/components/ArticleCard";
import { CareerCard } from "@/components/CareerCard";
import { OpeningOverlay } from "@/components/OpeningOverlay";
import { TeamCard } from "@/components/TeamCard";
import { getHomeData } from "@/lib/api";

export default async function HomePage() {
  const home = await getHomeData();

  return (
    <>
      <OpeningOverlay />
      <main>
        <section className="page-hero">
          <div className="page-shell hero-grid">
            <div>
              <span className="eyebrow">Institutional Counsel</span>
              <h1 className="hero-title">{home.site.hero_tagline}</h1>
              <p className="hero-summary">{home.site.hero_summary}</p>
              <div className="action-row">
                <Button href="/about" variant="solid">
                  了解律所
                </Button>
                <Button href={resolveAssetUrl(home.site.about_pdf_url) || "#"} variant="download">
                  下载律所详情
                </Button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-lines" />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="page-shell split-copy">
            <div className="section-header">
              <span className="eyebrow">About</span>
              <h2 className="page-title">{home.site.about_title}</h2>
            </div>
            <div className="panel">
              <p className="page-summary">{home.site.about_summary}</p>
              <p className="muted-copy">{home.site.about_content}</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="page-shell">
            <div className="section-header">
              <span className="eyebrow">Team</span>
              <h2 className="page-title">专业团队</h2>
            </div>
            <div className="team-grid">
              {home.team.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="page-shell">
            <div className="section-header">
              <span className="eyebrow">Insights</span>
              <h2 className="page-title">专业资讯</h2>
            </div>
            {home.insights.map((article) => (
              <ArticleCard article={article} href={`/insights/${article.slug}`} key={article.id} />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="page-shell">
            <div className="section-header">
              <span className="eyebrow">Research</span>
              <h2 className="page-title">专业研究</h2>
            </div>
            <div className="research-grid">
              {home.research.map((article) => (
                <ArticleCard article={article} href={`/research/${article.slug}`} key={article.id} coverUrl="/images/placeholder-cover.svg" />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="page-shell">
            <div className="section-header">
              <span className="eyebrow">Careers</span>
              <h2 className="page-title">加入我们</h2>
              <p className="page-summary">{home.site.talent_statement}</p>
            </div>
            <div className="careers-grid">
              {home.careers.map((career) => (
                <CareerCard career={career} key={career.id} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
