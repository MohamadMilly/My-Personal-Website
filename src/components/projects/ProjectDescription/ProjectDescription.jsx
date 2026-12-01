import styles from "./projectDescription.module.css";

export function ProjectDescription({ children }) {
  return (
    <section className={styles.section} aria-labelledby="project-overview">
      <h2 className={styles.heading} id="project-overview">
        Overview
      </h2>
      <div className={styles.description}>{children}</div>
    </section>
  );
}
