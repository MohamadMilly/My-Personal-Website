import { ChallengesSection } from "../../components/projects/ChallengesSection/ChallengesSection";
import { ProjectDescription } from "../../components/projects/ProjectDescription/ProjectDescription";
import { ProjectDetailsLayout } from "../../components/projects/ProjectDetailsLayout/ProjectDetailsLayout";
import { ProjectFeatures } from "../../components/projects/ProjectFeatures/ProjectFeatures";
import { ProjectPreviewImage } from "../../components/projects/ProjectPreviewImage/ProjectPreviewImage";
import { ExternalLink } from "../../components/ui/ExternalLink/ExternalLink";
import { Paragraph } from "../../components/ui/Paragraph/Paragraph";
import preview from "../../assets/projects/melocode/path_screen.png";

export function MeloCodeProjectPage() {
  return (
    <ProjectDetailsLayout title="Melocode">
      <ProjectPreviewImage>
        <img src={preview} alt="Melocode learning path screen" loading="eager" />
      </ProjectPreviewImage>
      <div>
        <ProjectDescription>
          I built Melocode to help people learn how to code by understanding
          the concepts deeply.
        </ProjectDescription>
        <ExternalLink href="https://melocode.vercel.app/">
          Live preview
        </ExternalLink>
        <ExternalLink href="https://github.com/MohamadMilly/Melocode">
          GitHub repository
        </ExternalLink>
        <ProjectFeatures>
          <ul>
            <li>
              Structured lessons, clearly organized into modules and learning
              paths.
            </li>
            <li>Coding and multiple-choice quizzes.</li>
            <li>Achievements, progress tracking, streaks, and a leaderboard.</li>
            <li>
              AI assistance that creates articles based on the original lesson
              content.
            </li>
          </ul>
        </ProjectFeatures>
        <ChallengesSection>
          <article>
            <h3>Planning and building the core first</h3>
            <Paragraph>
              The first challenge was planning the project. I decided to build
              the platform’s core first: Markdown files for the lessons, a
              static page generator to turn them into React components, and
              links connecting the lesson pages. Profiles, analytics,
              achievements, streaks, progress, and the leaderboard could come
              later. Building a solid foundation made it easier to add those
              features.
            </Paragraph>
          </article>
          <article>
            <h3>Keeping achievement logic separate</h3>
            <Paragraph>
              Another challenge was creating the achievements feature. Instead
              of checking achievements every time a related action happened, I
              used an event-driven approach. This kept achievement logic
              separate from progress, streak, and submission actions, so users
              did not have to wait for achievements to be calculated.
            </Paragraph>
          </article>
          <article>
            <h3>Changing the architecture as the project grew</h3>
            <Paragraph>
              I started with a technical-layer folder structure. As the project
              grew, I realized it was no longer the best fit, so I refactored
              the codebase to use vertical slices. Grouping code by feature
              improved cohesion, reduced coupling, and lowered the risk of
              breaking something when making changes.
            </Paragraph>
          </article>
        </ChallengesSection>
      </div>
    </ProjectDetailsLayout>
  );
}
