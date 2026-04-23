export interface Timestamped {
  id: number;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings extends Timestamped {
  firm_name: string;
  hero_tagline: string;
  hero_summary: string;
  about_title: string;
  about_summary: string;
  about_content: string;
  about_pdf_url: string | null;
  talent_statement: string;
  address: string;
  phone: string;
  email: string;
  copyright_text: string;
}

export interface TeamMember extends Timestamped {
  slug: string;
  name: string;
  position: string;
  short_bio: string;
  full_bio: string;
  education: string;
  experience: string;
  photo_url: string | null;
  resume_url: string | null;
  featured: boolean;
  status: string;
  sort_order: number;
}

export interface InsightArticle extends Timestamped {
  slug: string;
  title: string;
  excerpt: string;
  content_markdown: string;
  cover_image_url: string | null;
  published_at: string | null;
  featured: boolean;
  status: string;
  sort_order: number;
}

export interface ResearchArticle extends Timestamped {
  slug: string;
  title: string;
  excerpt: string;
  content_markdown: string;
  attachment_url: string | null;
  published_at: string | null;
  featured: boolean;
  status: string;
  sort_order: number;
}

export interface CareerPosition extends Timestamped {
  slug: string;
  title: string;
  location: string;
  summary: string;
  responsibilities: string;
  requirements: string;
  contact_email: string;
  status: string;
  sort_order: number;
}

export interface AdjacentLink {
  slug: string;
  title: string;
}

export interface InsightDetailResponse {
  item: InsightArticle;
  previous: AdjacentLink | null;
  next: AdjacentLink | null;
}

export interface ResearchDetailResponse {
  item: ResearchArticle;
  previous: AdjacentLink | null;
  next: AdjacentLink | null;
}

export interface HomeResponse {
  site: SiteSettings;
  team: TeamMember[];
  insights: InsightArticle[];
  research: ResearchArticle[];
  careers: CareerPosition[];
}

export interface DashboardStats {
  team_count: number;
  insight_count: number;
  research_count: number;
  career_count: number;
}

export interface UploadResponse {
  name: string;
  path: string;
  url: string;
  content_type: string;
  size: number;
}
