"use client";

import { ResourceManager } from "@/components/admin/ResourceManager";
import { mockTeam } from "@/lib/mock-data";
import type { TeamMember } from "@/types";

export default function AdminTeamPage() {
  return (
    <ResourceManager<TeamMember>
      description="维护团队成员资料、排序、发布状态，以及照片和简历链接。"
      emptyItem={{
        id: 0,
        created_at: "",
        updated_at: "",
        slug: "",
        name: "",
        position: "",
        short_bio: "",
        full_bio: "",
        education: "",
        experience: "",
        photo_url: null,
        resume_url: null,
        featured: false,
        status: "draft",
        sort_order: 0,
      }}
      fallbackItems={mockTeam}
      fields={[
        { name: "name", label: "姓名" },
        { name: "slug", label: "Slug" },
        { name: "position", label: "职位" },
        { name: "short_bio", label: "短简介", type: "textarea" },
        { name: "full_bio", label: "完整简介", type: "textarea" },
        { name: "education", label: "教育经历", type: "textarea" },
        { name: "experience", label: "专业经历", type: "textarea" },
        { name: "photo_url", label: "照片上传", type: "file", uploadCategory: "team_photo" },
        { name: "resume_url", label: "PDF 简历上传", type: "file", uploadCategory: "team_resume" },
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
      itemLabel={(item) => `${item.name}｜${item.position}`}
      resourcePath="/admin/team"
      title="团队管理"
    />
  );
}
