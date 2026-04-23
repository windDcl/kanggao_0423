"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import styles from "@/components/SiteHeader.module.css";

const navItems = [
  { href: "/about", label: "关于我们" },
  { href: "/team", label: "专业团队" },
  { href: "/insights", label: "专业资讯" },
  { href: "/research", label: "专业研究" },
  { href: "/careers", label: "加入我们" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={[styles.header, scrolled ? styles.scrolled : ""].join(" ").trim()}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          KANGGAO
        </Link>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link
              className={[styles.link, pathname === item.href ? styles.active : ""].join(" ").trim()}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
