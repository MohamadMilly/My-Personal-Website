import { ProjectDescription } from "../../components/projects/ProjectDescription/ProjectDescription";
import { ProjectDetailsLayout } from "../../components/projects/ProjectDetailsLayout/ProjectDetailsLayout";
import { ProjectPreviewImage } from "../../components/projects/ProjectPreviewImage/ProjectPreviewImage";
import preview from "../../assets/projects/wheres-waldo/gameplay.png";

export function WheresWaldoProjectPage() {
  return (
    <ProjectDetailsLayout title="Where’s Waldo">
      <ProjectPreviewImage>
        <img src={preview} alt="Where’s Waldo gameplay" loading="eager" />
      </ProjectPreviewImage>
      <div>
        <ProjectDescription>
          An interactive Where’s Waldo game.
        </ProjectDescription>
      </div>
    </ProjectDetailsLayout>
  );
}
