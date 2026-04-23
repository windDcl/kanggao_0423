"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/Button";
import styles from "@/components/OpeningOverlay.module.css";

const STORAGE_KEY = "kanggao-opening-seen";

export function OpeningOverlay() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const seen = window.sessionStorage.getItem(STORAGE_KEY);
    if (seen) {
      setHidden(true);
      return;
    }
    setHidden(false);
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
      setHidden(true);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const skip = () => {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
    setHidden(true);
  };

  return (
    <div className={[styles.overlay, hidden ? styles.hidden : ""].join(" ").trim()}>
      <div className={styles.wordmark}>
        <span className={styles.brand}>KANGGAO</span>
        <span className={styles.caption}>Counsel with structure</span>
      </div>
      <div className={styles.skip}>
        <Button onClick={skip} variant="ghost">
          跳过
        </Button>
      </div>
    </div>
  );
}
