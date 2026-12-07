import { graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import Seo from '~/components/Seo';
import { ImageContainer, Title } from '~/utils/styles';

const OurResourcesPage = ({ data: { file } }) => {
  return (
    <>
      <Title>Our Resources</Title>
      <p>&lsquo;We Are Still Here&rsquo; provide resources</p>

      <ImageContainer>
        <GatsbyImage image={getImage(file)} alt="Our Resources" />
      </ImageContainer>
    </>
  );
};

export default OurResourcesPage;

export const Head = ({ data: { file }, location }) => (
  <Seo
    title="Our Resources"
    image={file.childImageSharp.og.src}
    pathname={location.pathname}
  />
);

export const query = graphql`
  query ResourcesImageQuery {
    file(relativePath: { eq: "pages/our-resources.jpg" }) {
      childImageSharp {
        gatsbyImageData(width: 400, placeholder: BLURRED)
        og: resize(width: 1200) {
          src
        }
      }
    }
  }
`;
