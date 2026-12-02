import { ChallengesSection } from "../../components/projects/ChallengesSection/ChallengesSection";
import { ProjectDescription } from "../../components/projects/ProjectDescription/ProjectDescription";
import { ProjectDetailsLayout } from "../../components/projects/ProjectDetailsLayout/ProjectDetailsLayout";
import { ProjectFeatures } from "../../components/projects/ProjectFeatures/ProjectFeatures";
import { ProjectPreviewImage } from "../../components/projects/ProjectPreviewImage/ProjectPreviewImage";
import { ExternalLink } from "../../components/ui/ExternalLink/ExternalLink";
import { Paragraph } from "../../components/ui/Paragraph/Paragraph";
import preview from "../../assets/projects/blackbook/main_profile_page.png";

export function BlackBookProjectPage() {
  return (
    <ProjectDetailsLayout title="BlackBook">
      <ProjectPreviewImage>
        <img src={preview} alt="BlackBook profile page" loading="eager" />
      </ProjectPreviewImage>
      <div>
        <ProjectDescription>
          I built BlackBook as a social media platform where users can connect
          and share their thoughts.
        </ProjectDescription>
        <ExternalLink href="https://black-book-henna.vercel.app/">
          Live preview
        </ExternalLink>
        <ExternalLink href="https://github.com/MohamadMilly/BlackBook">
          GitHub repository
        </ExternalLink>
        <ProjectFeatures>
          <ul>
            <li>
              Posts, comments, and likes, with optimistic updates for likes.
            </li>
            <li>
              A clean dark interface with clear, intuitive navigation and
              actions.
            </li>
            <li>
              Follow other users and share stories that last for 24 hours and
              are accessible from their profiles.
            </li>
          </ul>
        </ProjectFeatures>
        <ChallengesSection>
          <article>
            <h3>Building the core features first</h3>
            <Paragraph>
              As always, I started with the core features: posts, comments,
              likes, following, and followers. I treated stories as a secondary
              feature to build after the essentials were in place.
            </Paragraph>
          </article>
          <article>
            <h3>Handling the follow-request lifecycle</h3>
            <Paragraph>
              I had to handle each step of the follow-request flow: sending a
              request, accepting it, and creating the follow relationship.
            </Paragraph>
          </article>
          <article>
            <h3>Keeping follow data in sync</h3>
            <Paragraph>
              I used TanStack Query to keep the data in sync and revalidate it
              after actions. For example, accepting a follow request revalidates
              the relevant follower data so the interface stays up to date.
            </Paragraph>
          </article>
          <article>
            <h3>Separating presentation from business logic</h3>
            <Paragraph>
              I initially formatted complex fields alongside the business
              logic. I later refactored this into backend presenters, which
              shape the data into a few simple, frontend-friendly fields and
              keep formatting separate from business logic.
            </Paragraph>
          </article>
        </ChallengesSection>
      </div>
    </ProjectDetailsLayout>
  );
}
