import type { CareerPosition } from "@/types";

import styles from "@/components/CareerCard.module.css";

export function CareerCard({ career }: { career: CareerPosition }) {
  return (
    <article className={styles.card}>
      <div>
        <h3 className={styles.title}>{career.title}</h3>
        <div className={styles.location}>{career.location}</div>
      </div>
      <p className={styles.text}>{career.summary}</p>
      <div className={styles.text}>{career.responsibilities}</div>
      <div className={styles.text}>{career.requirements}</div>
      <div className={styles.location}>{career.contact_email}</div>
    </article>
  );
}
