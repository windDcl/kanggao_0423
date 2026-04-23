import { TeamCard } from "@/components/TeamCard";
import { getTeam } from "@/lib/api";

export const metadata = {
  title: "专业团队",
  description: "浏览康高律师事务所专业团队成员与详细履历。",
};

export default async function TeamPage() {
  const team = await getTeam();
  return (
    <main className="page-shell">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Team</span>
          <h1 className="page-title">专业团队</h1>
          <p className="page-summary">以统一视觉与清晰结构呈现事务所的核心专业资产。</p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </section>
    </main>
  );
}
