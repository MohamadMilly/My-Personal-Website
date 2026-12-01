import { Header } from "../../components/header/Header/Header";
import { ProjectsSection } from "../../components/projects/ProjectsSection/ProjectsSection";
import { TechStackSection } from "../../components/tech-stack/TechStackSection/TechStackSection";

export function HomePage() {
  return (
    <>
      <Header />
      <TechStackSection />
      <ProjectsSection />
    </>
  );
}
