import { Avatar } from "../Avatar/Avatar";
import { Navbar } from "../Navbar/Navbar";
import { ProfTitle } from "../ProfTitle/ProfTitle";
import styles from "./header.module.css";

export function Header() {
  return (
    <header className={styles.header} id="home">
      <Navbar />
      <div className={styles.hero}>
        <ProfTitle />
        <Avatar />
      </div>
    </header>
  );
}
