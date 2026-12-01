import styles from "./techCard.module.css";

export function TechCard({ name, logo }) {
  return (
    <li className={styles.card}>
      <img className={styles.logo} src={logo} alt="" loading="lazy" />
      <h3 className={styles.name}>{name}</h3>
    </li>
  );
}
