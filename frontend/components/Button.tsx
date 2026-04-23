import type { ReactNode } from "react";
import Link from "next/link";

import styles from "@/components/Button.module.css";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost" | "download";
  disabled?: boolean;
  type?: "button" | "submit";
};

export function Button({
  children,
  href,
  onClick,
  variant = "ghost",
  disabled = false,
  type = "button",
}: ButtonProps) {
  const className = [styles.button, styles[variant], disabled ? styles.disabled : ""].join(" ").trim();
  if (href) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <button className={className} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
