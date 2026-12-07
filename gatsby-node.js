const path = require('path');

exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      alias: { '~': path.resolve(__dirname, 'src') },
    },
  });
};

// Stories live in content/stories/*.md. Images are referenced by filename
// and linked to the matching file in src/images.
exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type MarkdownRemark implements Node {
      frontmatter: StoryFrontmatter!
    }

    type StoryFrontmatter {
      title: String!
      slug: String!
      audio: String
      mainImage: StoryImage!
      images: [StoryImage!]!
    }

    type StoryImage {
      src: String!
      alt: String!
      image: File! @link(by: "base", from: "src")
    }
  `);
};

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { data, errors } = await graphql(`
    {
      allMarkdownRemark(sort: { frontmatter: { slug: ASC } }) {
        nodes {
          id
          frontmatter {
            title
            slug
          }
        }
      }
    }
  `);

  if (errors) {
    reporter.panicOnBuild('Error loading stories', errors);
    return;
  }

  const component = path.resolve('./src/templates/story.js');
  const stories = data.allMarkdownRemark.nodes;
  const toLink = (node) =>
    node
      ? { title: node.frontmatter.title, slug: node.frontmatter.slug }
      : null;

  stories.forEach((node, index) => {
    actions.createPage({
      path: `/story/${node.frontmatter.slug}/`,
      component,
      context: {
        id: node.id,
        previous: toLink(stories[index - 1]),
        next: toLink(stories[index + 1]),
      },
    });
  });
};
