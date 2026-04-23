import type { Metadata } from "next";

import { Button } from "@/components/Button";
import { getTeamMember } from "@/lib/api";
import { resolveAssetUrl } from "@/lib/format";

type Params = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const member = await getTeamMember(slug);
  return {
    title: `${member.name}｜${member.position}`,
    description: member.short_bio,
  };
}

export default async function TeamDetailPage({ params }: Params) {
  const { slug } = await params;
  const member = await getTeamMember(slug);

  return (
    <main className="page-shell">
      <section className="section">
        <div className="split-copy">
          <div className="panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={member.name} src={resolveAssetUrl(member.photo_url) || "/images/placeholder-portrait.svg"} />
          </div>
          <div className="meta-list">
            <span className="eyebrow">Profile</span>
            <h1 className="page-title">{member.name}</h1>
            <p className="page-summary">{member.position}</p>
            <p className="muted-copy">{member.short_bio}</p>
            <p className="muted-copy">{member.full_bio}</p>
            <div className="download-row">
              <Button href={resolveAssetUrl(member.resume_url) || "#"} variant="download">
                下载 PDF 简历
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="grid-two">
          <div className="panel">
            <h2>教育经历</h2>
            <p className="muted-copy" style={{ whiteSpace: "pre-line" }}>
              {member.education}
            </p>
          </div>
          <div className="panel">
            <h2>专业经历</h2>
            <p className="muted-copy" style={{ whiteSpace: "pre-line" }}>
              {member.experience}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
