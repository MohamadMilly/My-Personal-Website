import styles from "./aboutMeSection.module.css";
import { Paragraph } from "../ui/Paragraph/Paragraph";

export function AboutMeSection() {
  return (
    <section
      className={styles.section}
      id="about"
      aria-labelledby="about-title"
    >
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>A little about me</p>
          <h2 className={styles.title} id="about-title">
            Curious by nature.
            <br />
            <span className="highlight">Thoughtful by design.</span>
          </h2>
          <div className={styles.copy}>
            <Paragraph>
              I’m Mohammed Kashoul Milly, a web developer, mathematics
              enthusiast, and tutor who shares lessons on my personal channel.
              I’m committed to continuous learning and discovering new things,
              and I’m always open to collaborating with other developers.
            </Paragraph>
            <Paragraph>
              I think first, validate solutions, and refine them to meet a
              project’s requirements. I enjoy talking problems through with
              people and sharing ideas that help move a project forward. I have
              a strong instinct for spotting code smells, and I’m willing to
              refactor substantial parts of a codebase to make it cleaner and
              more extensible.
            </Paragraph>
          </div>
        </div>
      </div>
    </section>
  );
}
