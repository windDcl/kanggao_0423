"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { clearStoredToken } from "@/lib/auth";

import styles from "@/components/admin/AdminShell.module.css";

const items = [
  { href: "/admin", label: "概览" },
  { href: "/admin/team", label: "团队" },
  { href: "/admin/insights", label: "资讯" },
  { href: "/admin/research", label: "研究" },
  { href: "/admin/careers", label: "岗位" },
  { href: "/admin/about", label: "关于我们" },
  { href: "/admin/settings", label: "站点设置" },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link className={styles.brand} href="/">
          KANGGAO CMS
        </Link>
        <nav className={styles.nav}>
          {items.map((item) => (
            <Link
              className={[styles.link, pathname === item.href ? styles.active : ""].join(" ").trim()}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className={styles.main}>
        <div className={styles.topbar}>
          <h1 className={styles.title}>内容管理后台</h1>
          <button
            className={styles.logout}
            onClick={() => {
              clearStoredToken();
              router.replace("/admin/login");
            }}
            type="button"
          >
            退出登录
          </button>
        </div>
        {children}
      </main>
    </div>
  );
}
