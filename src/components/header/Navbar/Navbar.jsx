import styles from "./navbar.module.css";

export function Navbar() {
  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <ul className={styles.navList}>
        <li>
          <a className={styles.navLink} href="#home">
            Home
          </a>
        </li>
        <li>
          <a className={styles.navLink} href="#about">
            About me
          </a>
        </li>
        <li>
          <a className={styles.navLink} href="#projects">
            Projects
          </a>
        </li>
        <li>
          <a className={styles.navLink} href="#contact">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
