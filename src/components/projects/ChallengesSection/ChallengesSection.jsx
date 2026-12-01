import styles from "./challengesSection.module.css";

export function ChallengesSection({ children }) {
  return (
    <section className={styles.section} aria-labelledby="project-challenges">
      <h2 className={styles.heading} id="project-challenges">
        Challenges I <span className={styles.highlight}>overcame</span>
      </h2>
      <div className={styles.list}>{children}</div>
    </section>
  );
}
