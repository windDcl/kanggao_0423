import type { ReactNode } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteData } from "@/lib/api";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const site = await getSiteData();
  return (
    <>
      <SiteHeader />
      <div className="site-shell">
        {children}
        <SiteFooter site={site} />
      </div>
    </>
  );
}
