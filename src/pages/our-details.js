import { graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import Seo from '~/components/Seo';
import { ImageContainer, Title } from '~/utils/styles';

const OurDetailsPage = ({ data: { file } }) => {
  return (
    <>
      <Title>Our Details</Title>
      <p>
        Please get in touch with us if you have any questions. Also please reach
        out to us if you want to participate.{' '}
      </p>
      <p>
        If you would like to share the images, we would appreciate it if you got
        in touch with us beforehand.{' '}
      </p>
      <p>
        You can reach us:
        <br />
        via email:{' '}
        <a href="mailto:stories@wearestillhere.net">
          stories@wearestillhere.net
        </a>
        <br />
        via{' '}
        <a
          href="https://www.facebook.com/wearestillherestories"
          rel="noreferrer"
          target="_blank"
        >
          Facebook
        </a>
        <br />
        via{' '}
        <a
          href="https://www.instagram.com/wearestillherestories/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram
        </a>
      </p>
      <ImageContainer>
        <GatsbyImage image={getImage(file)} alt="Our Details" />
      </ImageContainer>
    </>
  );
};

export default OurDetailsPage;

export const Head = ({ data: { file }, location }) => (
  <Seo
    title="Our Details"
    image={file.childImageSharp.og.src}
    pathname={location.pathname}
  />
);

export const query = graphql`
  query DetailsImageQuery {
    file(relativePath: { eq: "pages/our-details.jpg" }) {
      childImageSharp {
        gatsbyImageData(width: 400, placeholder: BLURRED)
        og: resize(width: 1200) {
          src
        }
      }
    }
  }
`;
