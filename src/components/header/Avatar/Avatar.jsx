import MyPersonalPhoto from "../../../assets/me.jpg";
import styles from "./avatar.module.css";

export function Avatar() {
  return (
    <div className={styles.portraitFrame}>
      <span className={styles.portraitAccent} aria-hidden="true" />
      <img className={styles.portrait} src={MyPersonalPhoto} alt="Mohammed" />
    </div>
  );
}
