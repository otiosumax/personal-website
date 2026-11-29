import type { ReactNode } from "react";
import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}

function Container({ children, className, size = "default" }: ContainerProps) {
  return (
    <div
      className={`${styles.container} ${className ?? ""} ${size !== "default" ? styles[size] : ""}`}
    >
      {children}
    </div>
  );
}

export default Container;
