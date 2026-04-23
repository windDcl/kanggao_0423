import Link from "next/link";

import { resolveAssetUrl } from "@/lib/format";
import type { TeamMember } from "@/types";

import styles from "@/components/TeamCard.module.css";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <Link className={styles.card} href={`/team/${member.slug}`}>
      <div className={styles.imageWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={member.name} className={styles.image} src={resolveAssetUrl(member.photo_url)} />
      </div>
      <div>
        <div className={styles.name}>{member.name}</div>
        <div className={styles.role}>{member.position}</div>
      </div>
    </Link>
  );
}
