import styles from "./projectPreviewImage.module.css";

export function ProjectPreviewImage({ children }) {
  return (
    <div className={styles.frame}>
      {children}
    </div>
  );
}
