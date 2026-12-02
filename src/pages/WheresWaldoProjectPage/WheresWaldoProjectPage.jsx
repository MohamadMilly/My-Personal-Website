import { ChallengesSection } from "../../components/projects/ChallengesSection/ChallengesSection";
import { ProjectDescription } from "../../components/projects/ProjectDescription/ProjectDescription";
import { ProjectDetailsLayout } from "../../components/projects/ProjectDetailsLayout/ProjectDetailsLayout";
import { ProjectFeatures } from "../../components/projects/ProjectFeatures/ProjectFeatures";
import { ProjectPreviewImage } from "../../components/projects/ProjectPreviewImage/ProjectPreviewImage";
import { ExternalLink } from "../../components/ui/ExternalLink/ExternalLink";
import { Paragraph } from "../../components/ui/Paragraph/Paragraph";
import preview from "../../assets/projects/wheres-waldo/gameplay.png";

export function WheresWaldoProjectPage() {
  return (
    <ProjectDetailsLayout title="Where’s Waldo">
      <ProjectPreviewImage>
        <img src={preview} alt="Where’s Waldo gameplay" loading="eager" />
      </ProjectPreviewImage>
      <div>
        <ProjectDescription>
          I built Where’s Waldo as a timed game where players search a scene
          for specific characters and compete for the best score.
        </ProjectDescription>
        <ExternalLink href="https://where-s-waldo-frontend-3.vercel.app/">
          Live preview
        </ExternalLink>
        <ExternalLink href="https://github.com/MohamadMilly/Where-s-Waldo">
          GitHub repository
        </ExternalLink>
        <ProjectFeatures>
          <ul>
            <li>
              Choose from multiple scenes, each with its own character
              locations.
            </li>
            <li>
              A leaderboard for each scene, ranking the fastest players.
            </li>
            <li>
              An engaging gameplay experience with polished design, effects,
              animations, and an intuitive game board.
            </li>
          </ul>
        </ProjectFeatures>
        <ChallengesSection>
          <article>
            <h3>Keeping character checks accurate at every screen size</h3>
            <Paragraph>
              The game needed to work on screens of different sizes. If I used
              pixel coordinates to check a player’s selection, the target
              location would shift as the image resized. I used percentages
              relative to the scene image instead, so selections stay accurate
              across screen sizes.
            </Paragraph>
          </article>
          <article>
            <h3>Tracking scores securely</h3>
            <Paragraph>
              A player could change the browser code and manipulate a timer
              running on the client. To prevent that, I record each game
              session’s start and end times on the server and calculate the
              score from those records.
            </Paragraph>
          </article>
          <article>
            <h3>Matching the target hit area to each character</h3>
            <Paragraph>
              Scene images are not always square, so using only their width or
              height could make the answer area inaccurate. I set an oval
              detection range of 1.5% and used the average of the image’s width
              and height as its reference. This closely matched the characters
              without needing to show an awkward oval target on the game board,
              while keeping answer checks precise.
            </Paragraph>
          </article>
        </ChallengesSection>
      </div>
    </ProjectDetailsLayout>
  );
}
