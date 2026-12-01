import { ProjectDescription } from "../../components/projects/ProjectDescription/ProjectDescription";
import { ProjectDetailsLayout } from "../../components/projects/ProjectDetailsLayout/ProjectDetailsLayout";
import { ProjectPreviewImage } from "../../components/projects/ProjectPreviewImage/ProjectPreviewImage";
import preview from "../../assets/projects/blackbook/main_profile_page.png";

export function BlackBookProjectPage() {
  return (
    <ProjectDetailsLayout title="BlackBook">
      <ProjectPreviewImage>
        <img src={preview} alt="BlackBook profile page" loading="eager" />
      </ProjectPreviewImage>
      <div>
        <ProjectDescription>
          A project featuring a dedicated profile page.
        </ProjectDescription>
      </div>
    </ProjectDetailsLayout>
  );
}
