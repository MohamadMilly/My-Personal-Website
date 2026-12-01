import styles from "./projectCard.module.css";

export function ProjectCard({ children }) {
  return (
    <article className={styles.card} role="listitem">
      {children}
    </article>
  );
}
