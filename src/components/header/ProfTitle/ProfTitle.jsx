import styles from "./profTitle.module.css";

export function ProfTitle() {
  return (
    <div className={styles.introduction}>
      <h1 className={styles.title}>
        <span className={styles.greeting}>Hi, I am</span>
        <span className={styles.name}>Mohammed</span>
      </h1>
      <p className={styles.description}>
        I like to build web applications with great{" "}
        <span className={styles.architecture}>architecture</span>.
      </p>
    </div>
  );
}
