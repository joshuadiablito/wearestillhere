import { Link, graphql } from 'gatsby';
import ImageGallery from 'react-image-gallery';

import AudioPlayer from '~/components/AudioPlayer';
import Seo from '~/components/Seo';
import { Container, MainContent, Title } from '~/utils/styles';

import { Breadcrumbs, StoryTitle, Transcript, StoryNav } from './story.styles';

const toGalleryItem = ({ alt, image }) => ({
  original: image.childImageSharp.large.src,
  thumbnail: image.childImageSharp.thumbnail.src,
  originalAlt: alt,
  thumbnailAlt: alt,
});

const StoryPage = ({ data: { story }, pageContext: { previous, next } }) => {
  const { title, audio, mainImage, images } = story.frontmatter;
  const galleryItems = [mainImage, ...images].map(toGalleryItem);

  return (
    <Container>
      <MainContent>
        <Title>{title}</Title>
        <Breadcrumbs aria-label="Breadcrumb">
          <Link to="/">Our Project</Link> &raquo;{' '}
          <span aria-current="page">{title}</span>
        </Breadcrumbs>
        <ImageGallery
          items={galleryItems}
          lazyLoad
          showPlayButton={false}
          showBullets
          showIndex
        />
        {audio && (
          // Keyed by src so state resets when moving between stories.
          <AudioPlayer
            key={audio}
            src={audio}
            title={title}
            artwork={mainImage.image.childImageSharp.thumbnail.src}
          />
        )}
        <StoryTitle>{title}&apos;s story</StoryTitle>
        <Transcript dangerouslySetInnerHTML={{ __html: story.html }} />
        <StoryNav aria-label="More stories">
          {previous && (
            <Link to={`/story/${previous.slug}/`} rel="prev">
              &larr; {previous.title}
            </Link>
          )}
          {next && (
            <Link to={`/story/${next.slug}/`} rel="next">
              {next.title} &rarr;
            </Link>
          )}
        </StoryNav>
      </MainContent>
    </Container>
  );
};

export default StoryPage;

export const Head = ({ data: { story }, location }) => {
  const { title, mainImage } = story.frontmatter;

  return (
    <Seo
      title={title}
      description={`${title}'s story: photographs of home and an interview about living with HIV.`}
      image={mainImage.image.childImageSharp.large.src}
      pathname={location.pathname}
    />
  );
};

export const query = graphql`
  fragment GalleryImage on StoryImage {
    alt
    image {
      childImageSharp {
        large: resize(width: 800) {
          src
        }
        thumbnail: resize(width: 250) {
          src
        }
      }
    }
  }

  query Story($id: String!) {
    story: markdownRemark(id: { eq: $id }) {
      html
      frontmatter {
        title
        audio
        mainImage {
          ...GalleryImage
        }
        images {
          ...GalleryImage
        }
      }
    }
  }
`;
