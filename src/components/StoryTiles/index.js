import { Link, graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import { Grid, StoryTile, TitleBlock } from './styles';

const StoryTiles = () => {
  const { allMarkdownRemark } = useStaticQuery(graphql`
    query StoryTiles {
      allMarkdownRemark(sort: { frontmatter: { slug: ASC } }) {
        nodes {
          id
          frontmatter {
            slug
            title
            mainImage {
              image {
                childImageSharp {
                  gatsbyImageData(width: 300, placeholder: BLURRED)
                }
              }
            }
          }
        }
      }
    }
  `);

  return (
    <Grid>
      {allMarkdownRemark.nodes.map(({ id, frontmatter }) => (
        <StoryTile key={id}>
          <Link to={`/story/${frontmatter.slug}/`}>
            {/* The title below names the link, so the image is decorative. */}
            <GatsbyImage image={getImage(frontmatter.mainImage.image)} alt="" />
            <TitleBlock>{frontmatter.title}</TitleBlock>
          </Link>
        </StoryTile>
      ))}
    </Grid>
  );
};

export default StoryTiles;
