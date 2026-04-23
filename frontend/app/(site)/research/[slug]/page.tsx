import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/Button";
import { RichText } from "@/components/RichText";
import { formatDate, resolveAssetUrl } from "@/lib/format";
import { getResearchDetail } from "@/lib/api";

type Params = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const data = await getResearchDetail(slug);
  return {
    title: data.item.title,
    description: data.item.excerpt,
  };
}

export default async function ResearchDetailPage({ params }: Params) {
  const { slug } = await params;
  const data = await getResearchDetail(slug);
  return (
    <main className="page-shell">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">{formatDate(data.item.published_at)}</span>
          <h1 className="page-title">{data.item.title}</h1>
          <p className="page-summary">{data.item.excerpt}</p>
        </div>
        <div className="article-layout">
          <div className="panel">
            <RichText content={data.item.content_markdown} />
            <div className="download-row" style={{ marginTop: "1.5rem" }}>
              <Button href={resolveAssetUrl(data.item.attachment_url) || "#"} variant="download">
                下载附件
              </Button>
            </div>
          </div>
          <aside className="article-aside">
            <Button href="/research" variant="ghost">
              返回研究列表
            </Button>
            {data.previous && (
              <Link className="adjacent-link" href={`/research/${data.previous.slug}`}>
                上一篇：{data.previous.title}
              </Link>
            )}
            {data.next && (
              <Link className="adjacent-link" href={`/research/${data.next.slug}`}>
                下一篇：{data.next.title}
              </Link>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
