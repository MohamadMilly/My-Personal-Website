import { ProjectsList } from "../ProjectsList/ProjectsList";
import styles from "./projectsSection.module.css";

export function ProjectsSection() {
  return (
    <section
      className={styles.section}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className={styles.container}>
        <p className={styles.eyebrow}>Selected work</p>
        <h2 className={styles.title} id="projects-title">
          A few of my <span className={styles.highlight}>projects</span>
        </h2>
        <ProjectsList />
      </div>
    </section>
  );
}
