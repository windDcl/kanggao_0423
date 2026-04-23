"use client";

import { useEffect, useState } from "react";

import { adminRequest, getDashboardStatsFallback } from "@/lib/api";
import { getStoredToken } from "@/lib/auth";
import type { DashboardStats } from "@/types";

export function DashboardClient() {
  const [stats, setStats] = useState<DashboardStats>(getDashboardStatsFallback());

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      return;
    }
    void adminRequest<DashboardStats>("/admin/site/dashboard", token)
      .then((data) => {
        if (data) {
          setStats(data);
        }
      })
      .catch(() => setStats(getDashboardStatsFallback()));
  }, []);

  return (
    <section className="admin-stat-grid">
      <article className="admin-stat-card">
        <span>团队成员</span>
        <strong>{stats.team_count}</strong>
      </article>
      <article className="admin-stat-card">
        <span>资讯文章</span>
        <strong>{stats.insight_count}</strong>
      </article>
      <article className="admin-stat-card">
        <span>研究文章</span>
        <strong>{stats.research_count}</strong>
      </article>
      <article className="admin-stat-card">
        <span>开放岗位</span>
        <strong>{stats.career_count}</strong>
      </article>
    </section>
  );
}
