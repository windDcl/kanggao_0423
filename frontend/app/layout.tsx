import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://127.0.0.1:3000"),
  title: {
    default: "康诰律师事务所",
    template: "%s | 康诰律师事务所",
  },
  description: "康诰律师事务所官网与轻 CMS 系统，聚焦团队、专业资讯、研究与招聘展示。",
  openGraph: {
    title: "康诰律师事务所",
    description: "在不确定中，提供确定性的法律解决方案。",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
