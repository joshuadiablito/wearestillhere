import { Link, graphql } from 'gatsby';
import ImageGallery from 'react-image-gallery';
import AudioPlayer from 'react-h5-audio-player';

import Seo from '~/components/Seo';
import { Container, MainContent, Title } from '~/utils/styles';

import { Breadcrumbs, StoryTitle, StoryDescription } from './story.styles';

const toGalleryItem = ({ childImageSharp }) => ({
  original: childImageSharp.large.src,
  thumbnail: childImageSharp.thumbnail.src,
});

const StoryPage = ({ data: { story } }) => {
  const galleryItems = [story.mainImage, ...story.images].map(toGalleryItem);

  return (
    <Container>
      <MainContent>
        <Title>{story.title}</Title>
        <Breadcrumbs aria-label="Breadcrumb">
          <Link to="/">Our Project</Link> &raquo;{' '}
          <span aria-current="page">{story.title}</span>
        </Breadcrumbs>
        <ImageGallery
          items={galleryItems}
          lazyLoad
          showPlayButton={false}
          showBullets
          showIndex
        />
        {story.audioFile && (
          <AudioPlayer src={story.audioFile} timeFormat="mm:ss" />
        )}
        <StoryTitle>{story.title}&apos;s story</StoryTitle>
        <StoryDescription
          dangerouslySetInnerHTML={{ __html: story.transcript }}
        />
      </MainContent>
    </Container>
  );
};

export default StoryPage;

export const Head = ({ data: { story }, location }) => (
  <Seo
    title={story.title}
    description={`${story.title}'s story: photographs of home and an interview about living with HIV.`}
    image={story.mainImage.childImageSharp.large.src}
    pathname={location.pathname}
  />
);

export const query = graphql`
  fragment GalleryImage on File {
    childImageSharp {
      large: resize(width: 800) {
        src
      }
      thumbnail: resize(width: 250) {
        src
      }
    }
  }

  query Story($id: String!) {
    story(id: { eq: $id }) {
      title
      audioFile
      transcript
      mainImage {
        ...GalleryImage
      }
      images {
        ...GalleryImage
      }
    }
  }
`;
