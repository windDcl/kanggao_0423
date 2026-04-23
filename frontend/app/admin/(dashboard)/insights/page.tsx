"use client";

import { ResourceManager } from "@/components/admin/ResourceManager";
import { mockInsights } from "@/lib/mock-data";
import type { InsightArticle } from "@/types";

export default function AdminInsightsPage() {
  return (
    <ResourceManager<InsightArticle>
      description="维护资讯文章标题、摘要、正文、发布时间和封面图。"
      emptyItem={{
        id: 0,
        created_at: "",
        updated_at: "",
        slug: "",
        title: "",
        excerpt: "",
        content_markdown: "",
        cover_image_url: null,
        published_at: null,
        featured: false,
        status: "draft",
        sort_order: 0,
      }}
      fallbackItems={mockInsights}
      fields={[
        { name: "title", label: "标题" },
        { name: "slug", label: "Slug" },
        { name: "excerpt", label: "摘要", type: "textarea" },
        { name: "content_markdown", label: "正文", type: "textarea" },
        { name: "cover_image_url", label: "封面图上传", type: "file", uploadCategory: "insight_cover" },
        { name: "published_at", label: "发布时间", type: "datetime-local" },
        { name: "featured", label: "首页精选", type: "checkbox" },
        {
          name: "status",
          label: "状态",
          type: "select",
          options: [
            { label: "草稿", value: "draft" },
            { label: "已发布", value: "published" },
          ],
        },
        { name: "sort_order", label: "排序", type: "number" },
      ]}
      itemLabel={(item) => item.title}
      resourcePath="/admin/insights"
      title="资讯管理"
    />
  );
}
