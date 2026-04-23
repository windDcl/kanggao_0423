import { CareerCard } from "@/components/CareerCard";
import { getCareers, getSiteData } from "@/lib/api";

export const metadata = {
  title: "加入我们",
  description: "查看康高律师事务所当前开放岗位与投递方式。",
};

export default async function CareersPage() {
  const [careers, site] = await Promise.all([getCareers(), getSiteData()]);

  return (
    <main className="page-shell">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Careers</span>
          <h1 className="page-title">加入我们</h1>
          <p className="page-summary">{site.talent_statement}</p>
        </div>
        <div className="careers-grid">
          {careers.length ? (
            careers.map((career) => <CareerCard career={career} key={career.id} />)
          ) : (
            <article className="panel">
              <p className="muted-copy">当前暂无开放岗位，欢迎发送简历至 {site.email}。</p>
            </article>
          )}
        </div>
      </section>
    </main>
  );
}
