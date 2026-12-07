import StoryTiles from '~/components/StoryTiles';
import Seo from '~/components/Seo';
import { ProjectInfo, Title } from '~/utils/styles';

const IndexPage = () => (
  <>
    <Title>Our Project</Title>
    <ProjectInfo>
      Our project aims to show the world how the HIV/AIDS community curates
      their own living spaces to benefit mental health and well-being.
    </ProjectInfo>
    <ProjectInfo>
      We want also to prove that it&rsquo;s a condition that could affect each
      and every one of us, yet can also be managed so successfully that it
      proves no hindrance to a long and well-lived life.
    </ProjectInfo>
    <ProjectInfo>
      We invite you to meet our brave participants who have come forward to talk
      candidly about their lived experiences with the virus known as HIV.
    </ProjectInfo>
    <StoryTiles />
  </>
);

export default IndexPage;

export const Head = ({ location }) => (
  <Seo title="Our Project" pathname={location.pathname} />
);
