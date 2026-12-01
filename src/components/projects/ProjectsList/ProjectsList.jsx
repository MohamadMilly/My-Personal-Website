import { Link } from "react-router";
import blackbookPreview from "../../../assets/projects/blackbook/main_profile_page.png";
import melocodePreview from "../../../assets/projects/melocode/path_screen.png";
import wheresWaldoPreview from "../../../assets/projects/wheres-waldo/gameplay.png";
import { ProjectCard } from "../ProjectCard/ProjectCard";
import { ProjectPreviewImage } from "../ProjectPreviewImage/ProjectPreviewImage";
import styles from "./projectsList.module.css";

export function ProjectsList() {
  return (
    <div className={styles.list} role="list" aria-label="Projects">
      <ProjectCard>
        <ProjectPreviewImage>
          <img
            src={melocodePreview}
            alt="Melocode learning path screen"
            loading="lazy"
          />
        </ProjectPreviewImage>
        <h3>Melocode</h3>
        <p>
          An educational platform to teach people how to code with deep
          understanding.
        </p>
        <Link to="/projects/melocode">
          Explore project <span aria-hidden="true">↗</span>
        </Link>
      </ProjectCard>
      <ProjectCard>
        <ProjectPreviewImage>
          <img
            src={wheresWaldoPreview}
            alt="Where’s Waldo gameplay"
            loading="lazy"
          />
        </ProjectPreviewImage>
        <h3>Where’s Waldo</h3>
        <p>An interactive Where’s Waldo game.</p>
        <Link to="/projects/wheres-waldo">
          Explore project <span aria-hidden="true">↗</span>
        </Link>
      </ProjectCard>
      <ProjectCard>
        <ProjectPreviewImage>
          <img
            src={blackbookPreview}
            alt="BlackBook profile page"
            loading="lazy"
          />
        </ProjectPreviewImage>
        <h3>BlackBook</h3>
        <p>A project featuring a dedicated profile page.</p>
        <Link to="/projects/blackbook">
          Explore project <span aria-hidden="true">↗</span>
        </Link>
      </ProjectCard>
    </div>
  );
}
