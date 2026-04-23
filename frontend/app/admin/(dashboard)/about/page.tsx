"use client";

import { SingletonManager } from "@/components/admin/SingletonManager";
import { mockSite } from "@/lib/mock-data";
import type { SiteSettings } from "@/types";

export default function AdminAboutPage() {
  return (
    <SingletonManager<SiteSettings>
      description="维护关于我们内容、品牌说明以及律所详情 PDF。"
      fallback={mockSite}
      fields={[
        { name: "about_title", label: "标题" },
        { name: "about_summary", label: "摘要", type: "textarea" },
        { name: "about_content", label: "正文", type: "textarea" },
        { name: "about_pdf_url", label: "律所详情 PDF", type: "file", uploadCategory: "site_asset" },
        { name: "talent_statement", label: "人才理念", type: "textarea" },
      ]}
      path="/admin/site"
      title="关于我们"
    />
  );
}
