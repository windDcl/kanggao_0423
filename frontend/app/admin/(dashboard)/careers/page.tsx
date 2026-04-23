"use client";

import { ResourceManager } from "@/components/admin/ResourceManager";
import { mockCareers } from "@/lib/mock-data";
import type { CareerPosition } from "@/types";

export default function AdminCareersPage() {
  return (
    <ResourceManager<CareerPosition>
      description="维护岗位信息、职责要求与展示状态。"
      emptyItem={{
        id: 0,
        created_at: "",
        updated_at: "",
        slug: "",
        title: "",
        location: "",
        summary: "",
        responsibilities: "",
        requirements: "",
        contact_email: "",
        status: "draft",
        sort_order: 0,
      }}
      fallbackItems={mockCareers}
      fields={[
        { name: "title", label: "岗位名称" },
        { name: "slug", label: "Slug" },
        { name: "location", label: "地点" },
        { name: "summary", label: "岗位简介", type: "textarea" },
        { name: "responsibilities", label: "岗位职责", type: "textarea" },
        { name: "requirements", label: "岗位要求", type: "textarea" },
        { name: "contact_email", label: "投递邮箱" },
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
      itemLabel={(item) => `${item.title}｜${item.location}`}
      resourcePath="/admin/careers"
      title="岗位管理"
    />
  );
}
