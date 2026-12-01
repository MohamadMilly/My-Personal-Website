import expressLogo from "../../../assets/tech_stack/expressjs.png";
import nodeLogo from "../../../assets/tech_stack/nodejs.png";
import postgresLogo from "../../../assets/tech_stack/postgresql.png";
import reactLogo from "../../../assets/tech_stack/reactjs.png";
import typescriptLogo from "../../../assets/tech_stack/typescript.png";
import { TechCard } from "../TechCard/TechCard";
import styles from "./techStackSection.module.css";

const technologies = [
  { name: "React", logo: reactLogo },
  { name: "TypeScript", logo: typescriptLogo },
  { name: "Node.js", logo: nodeLogo },
  { name: "Express.js", logo: expressLogo },
  { name: "PostgreSQL", logo: postgresLogo },
];

export function TechStackSection() {
  return (
    <section
      className={styles.section}
      id="tech-stack"
      aria-labelledby="tech-stack-title"
    >
      <div className={styles.container}>
        <h2 className={styles.title} id="tech-stack-title">
          My <span className={styles.tech}>Tech</span> Stack
        </h2>
        <ul className={styles.grid}>
          {technologies.map(({ name, logo }) => (
            <TechCard key={name} name={name} logo={logo} />
          ))}
        </ul>
      </div>
    </section>
  );
}
