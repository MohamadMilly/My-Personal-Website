import { Link } from "react-router";
import styles from "./projectDetailsLayout.module.css";

export function ProjectDetailsLayout({ title, children }) {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link className={styles.backLink} to="/#projects">
          <span aria-hidden="true">←</span> Back to projects
        </Link>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Project details</p>
          <h1 className={styles.title}>{title}</h1>
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </main>
  );
}
