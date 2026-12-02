import styles from "./projectDescription.module.css";
import { Paragraph } from "../../ui/Paragraph/Paragraph";

export function ProjectDescription({ children }) {
  return (
    <section className={styles.section} aria-labelledby="project-overview">
      <h2 className={styles.heading} id="project-overview">
        Overview
      </h2>
      <div className={styles.description}>
        <Paragraph>{children}</Paragraph>
      </div>
    </section>
  );
}
