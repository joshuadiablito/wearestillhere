import { graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import Seo from '~/components/Seo';
import { ImageContainer, Title } from '~/utils/styles';

const OurParticipantsPage = ({ data: { file } }) => {
  return (
    <>
      <Title>Our Participants</Title>
      <p>
        &lsquo;We Are Still Here&rsquo; is a project that cannot live without
        its participants. Therefore we want to invite you to share your
        narrative and experience about HIV/AIDS and help create more a diverse
        perception about living with the virus. We also welcome all of those
        within the HIV-negative world who have been affected or those of you who
        have questions. We are still here and we are everybody. We are only the
        beginning. Inclusivity is a journey and it’s something you can help
        navigate.
      </p>
      <ImageContainer>
        <GatsbyImage image={getImage(file)} alt="Our Participants" />
      </ImageContainer>
    </>
  );
};

export default OurParticipantsPage;

export const Head = ({ data: { file }, location }) => (
  <Seo
    title="Our Participants"
    image={file.childImageSharp.og.src}
    pathname={location.pathname}
  />
);

export const query = graphql`
  query ParticipantsImageQuery {
    file(relativePath: { eq: "pages/our-participants.jpg" }) {
      childImageSharp {
        gatsbyImageData(width: 400, placeholder: BLURRED)
        og: resize(width: 1200) {
          src
        }
      }
    }
  }
`;
