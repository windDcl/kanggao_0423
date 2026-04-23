import type { SiteSettings } from "@/types";

import styles from "@/components/SiteFooter.module.css";

export function SiteFooter({ site }: { site: SiteSettings }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.block}>
          <span className={styles.label}>事务所</span>
          <span className={styles.value}>{site.firm_name}</span>
          <span className={styles.value}>{site.copyright_text}</span>
        </div>
        <div className={styles.block}>
          <span className={styles.label}>联系</span>
          <span className={styles.value}>{site.address}</span>
          <span className={styles.value}>{site.phone}</span>
        </div>
        <div className={styles.block}>
          <span className={styles.label}>邮箱</span>
          <span className={styles.value}>{site.email}</span>
        </div>
      </div>
    </footer>
  );
}
