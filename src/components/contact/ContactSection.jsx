import styles from "./contactSection.module.css";

export function ContactSection() {
  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>I’d love to hear from you</p>
          <h2 className={styles.title} id="contact-title">
            Contact <span className="highlight">me</span>
          </h2>
          <p className={styles.description}>
            Have a question, want to build a project together, or need help
            solving a project-related problem? Let’s talk.
          </p>
          <p className={styles.thanks}>
            Thanks for making it this far through my personal website.
          </p>
        </div>

        <nav className={styles.links} aria-label="Contact methods">
          <a className={styles.contactLink} href="mailto:millymohamad2@gmail.com">
            <span className={styles.linkLabel}>Email me</span>
            <span className={styles.linkValue}>millymohamad2@gmail.com</span>
            <span className={styles.arrow} aria-hidden="true">
              ↗
            </span>
          </a>
          <a
            className={styles.contactLink}
            href="https://t.me/V_7oz"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.linkLabel}>Message me on Telegram</span>
            <span className={styles.linkValue}>@V_7oz</span>
            <span className={styles.arrow} aria-hidden="true">
              ↗
            </span>
          </a>
        </nav>
      </div>
    </section>
  );
}
