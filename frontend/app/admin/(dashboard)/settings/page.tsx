"use client";

import { SingletonManager } from "@/components/admin/SingletonManager";
import { mockSite } from "@/lib/mock-data";
import type { SiteSettings } from "@/types";

export default function AdminSettingsPage() {
  return (
    <SingletonManager<SiteSettings>
      description="维护全站基础信息、首页文案和 Footer 数据。"
      fallback={mockSite}
      fields={[
        { name: "firm_name", label: "律所名称" },
        { name: "hero_tagline", label: "首页标语" },
        { name: "hero_summary", label: "首页辅助文案", type: "textarea" },
        { name: "address", label: "地址" },
        { name: "phone", label: "电话" },
        { name: "email", label: "邮箱" },
        { name: "copyright_text", label: "版权信息" },
      ]}
      path="/admin/site"
      title="站点设置"
    />
  );
}
