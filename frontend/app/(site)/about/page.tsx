import { resolveAssetUrl } from "@/lib/format";
import { Button } from "@/components/Button";
import { getSiteData } from "@/lib/api";

export const metadata = {
  title: "关于我们",
  description: "了解康诰律师事务所的品牌立场、方法与机构信息。",
};

export default async function AboutPage() {
  const site = await getSiteData();
  return (
    <main className="page-shell">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">About</span>
          <h1 className="page-title">{site.about_title}</h1>
          <p className="page-summary">{site.about_summary}</p>
        </div>
        <div className="grid-two">
          <div className="panel">
            <p className="muted-copy">{site.about_content}</p>
          </div>
          <div className="panel meta-list">
            <div>
              <strong>地址</strong>
              <p className="muted-copy">{site.address}</p>
            </div>
            <div>
              <strong>电话</strong>
              <p className="muted-copy">{site.phone}</p>
            </div>
            <div>
              <strong>邮箱</strong>
              <p className="muted-copy">{site.email}</p>
            </div>
            <div className="download-row">
              <Button href={resolveAssetUrl(site.about_pdf_url) || "#"} variant="download">
                下载律所详情
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
