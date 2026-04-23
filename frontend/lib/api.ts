import { API_BASE_URL } from "@/lib/config";
import {
  getMockInsightDetail,
  getMockResearchDetail,
  mockCareers,
  mockHome,
  mockInsights,
  mockResearch,
  mockSite,
  mockTeam,
} from "@/lib/mock-data";
import type {
  CareerPosition,
  DashboardStats,
  HomeResponse,
  InsightArticle,
  InsightDetailResponse,
  ResearchArticle,
  ResearchDetailResponse,
  SiteSettings,
  TeamMember,
  UploadResponse,
} from "@/types";

const getPublic = async <T>(path: string, fallback: T): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: 60 },
    });
    if (!response.ok) {
      throw new Error(`Failed request ${path}`);
    }
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
};

export const getHomeData = () => getPublic<HomeResponse>("/public/home", mockHome);
export const getSiteData = () => getPublic<SiteSettings>("/public/site", mockSite);
export const getTeam = () => getPublic<TeamMember[]>("/public/team", mockTeam);
export const getTeamMember = async (slug: string) => {
  const result = await getPublic<TeamMember>(
    `/public/team/${slug}`,
    mockTeam.find((member) => member.slug === slug) ?? mockTeam[0],
  );
  return result;
};
export const getInsights = () => getPublic<InsightArticle[]>("/public/insights", mockInsights);
export const getInsightDetail = (slug: string) =>
  getPublic<InsightDetailResponse>(`/public/insights/${slug}`, getMockInsightDetail(slug));
export const getResearch = () => getPublic<ResearchArticle[]>("/public/research", mockResearch);
export const getResearchDetail = (slug: string) =>
  getPublic<ResearchDetailResponse>(`/public/research/${slug}`, getMockResearchDetail(slug));
export const getCareers = () => getPublic<CareerPosition[]>("/public/careers", mockCareers);

export const adminRequest = async <T>(
  path: string,
  token: string,
  init?: RequestInit,
): Promise<T | null> => {
  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (!(init?.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL ?? API_BASE_URL}${path}`, {
    ...init,
    headers,
  });
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `Request failed: ${path}`);
  }
  if (response.status === 204) {
    return null;
  }
  return (await response.json()) as T;
};

export const loginRequest = async (email: string, password: string) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL ?? API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    throw new Error("登录失败，请检查账号密码。");
  }
  return response.json() as Promise<{ access_token: string; expires_at: string }>;
};

export const uploadAsset = async (
  token: string,
  category: string,
  file: File,
) => {
  const form = new FormData();
  form.append("file", file);
  return adminRequest<UploadResponse>(`/admin/uploads?category=${category}`, token, {
    method: "POST",
    body: form,
  });
};

export const getDashboardStatsFallback = (): DashboardStats => ({
  team_count: mockTeam.length,
  insight_count: mockInsights.length,
  research_count: mockResearch.length,
  career_count: mockCareers.length,
});
