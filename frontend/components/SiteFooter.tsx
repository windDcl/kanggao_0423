import type { SiteSettings } from "@/types";

import styles from "@/components/SiteFooter.module.css";

export function SiteFooter({ site }: { site: SiteSettings }) {
  void site;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="KANGGAO 康诰律师事务所" src="/images/site/logo.png" />
        </div>
        <div className={styles.block}>
          <span className={styles.label}>联系我们</span>
          <span className={styles.value}>+86 10 1234 5678</span>
          <span className={styles.value}>contact@kanggao.com</span>
        </div>
        <div className={styles.block}>
          <span className={styles.label}>地址</span>
          <span className={styles.value}>北京市朝阳区建国路 81 号</span>
          <span className={styles.value}>华贸中心 1 号写字楼 15 层</span>
        </div>
        <div className={styles.block}>
          <span className={styles.label}>关注我们</span>
          <span className={styles.socials} aria-label="微信">
            <span>微</span>
            <span>信</span>
          </span>
        </div>
      </div>
      <div className={styles.legal}>
        <span>© 2024 康诰律师事务所 KANGGAO. All rights reserved.</span>
        <span>京ICP备12345678号-1</span>
      </div>
    </footer>
  );
}
