import styles from "./profTitle.module.css";
import { Paragraph } from "../../ui/Paragraph/Paragraph";

export function ProfTitle() {
  return (
    <div className={styles.introduction}>
      <h1 className={styles.title}>
        <span className={styles.greeting}>Hi, I am</span>
        <span className={styles.name}>Mohammed</span>
      </h1>
      <div className={styles.description}>
        <Paragraph>
          I like to build web applications with great{" "}
          <span className={`highlight ${styles.architecture}`}>
            architecture
          </span>
          .
        </Paragraph>
      </div>
    </div>
  );
}
