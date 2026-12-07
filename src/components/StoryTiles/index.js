import { Link, graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import { Grid, StoryTile, TitleBlock } from './styles';

const StoryTiles = () => {
  const { allStory } = useStaticQuery(graphql`
    query StoryTiles {
      allStory(sort: { order: ASC }) {
        nodes {
          id
          slug
          title
          mainImage {
            childImageSharp {
              gatsbyImageData(width: 300, placeholder: BLURRED)
            }
          }
        }
      }
    }
  `);

  return (
    <Grid>
      {allStory.nodes.map(({ id, slug, title, mainImage }) => (
        <StoryTile key={id}>
          <Link to={`/story/${slug}/`}>
            <GatsbyImage image={getImage(mainImage)} alt={title} />
            <TitleBlock>{title}</TitleBlock>
          </Link>
        </StoryTile>
      ))}
    </Grid>
  );
};

export default StoryTiles;
