"use client";

import { ResourceManager } from "@/components/admin/ResourceManager";
import { mockResearch } from "@/lib/mock-data";
import type { ResearchArticle } from "@/types";

export default function AdminResearchPage() {
  return (
    <ResourceManager<ResearchArticle>
      description="维护研究文章内容、发布时间以及附件/PDF 资源。"
      emptyItem={{
        id: 0,
        created_at: "",
        updated_at: "",
        slug: "",
        title: "",
        excerpt: "",
        content_markdown: "",
        attachment_url: null,
        published_at: null,
        featured: false,
        status: "draft",
        sort_order: 0,
      }}
      fallbackItems={mockResearch}
      fields={[
        { name: "title", label: "标题" },
        { name: "slug", label: "Slug" },
        { name: "excerpt", label: "摘要", type: "textarea" },
        { name: "content_markdown", label: "正文", type: "textarea" },
        { name: "attachment_url", label: "附件上传", type: "file", uploadCategory: "research_file" },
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
      resourcePath="/admin/research"
      title="研究管理"
    />
  );
}
