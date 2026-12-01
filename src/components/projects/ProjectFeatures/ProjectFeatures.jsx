import styles from "./projectFeatures.module.css";

export function ProjectFeatures({ children }) {
  return (
    <section className={styles.section} aria-labelledby="project-features">
      <h2 className={styles.heading} id="project-features">
        Features
      </h2>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
