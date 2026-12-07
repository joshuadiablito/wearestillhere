const path = require('path');
const stories = require('./src/data/stories');

exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      alias: { '~': path.resolve(__dirname, 'src') },
    },
  });
};

exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type Story implements Node @dontInfer {
      order: Int!
      title: String!
      slug: String!
      audioFile: String
      shortDescription: String
      transcript: String!
      mainImage: File! @link(by: "base", from: "mainImageName")
      images: [File!]! @link(by: "base", from: "imageNames")
    }
  `);
};

exports.sourceNodes = ({ actions, createNodeId, createContentDigest }) => {
  stories.forEach(({ mainImage, images, ...story }, order) => {
    const data = {
      ...story,
      order,
      mainImageName: mainImage,
      // Gallery images are displayed in filename order.
      imageNames: [...images].sort(),
    };

    actions.createNode({
      ...data,
      id: createNodeId(`story-${story.slug}`),
      internal: { type: 'Story', contentDigest: createContentDigest(data) },
    });
  });
};

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { data, errors } = await graphql(`
    {
      allStory {
        nodes {
          id
          slug
        }
      }
    }
  `);

  if (errors) {
    reporter.panicOnBuild('Error loading stories', errors);
    return;
  }

  const component = path.resolve('./src/templates/story.js');

  data.allStory.nodes.forEach(({ id, slug }) => {
    actions.createPage({
      path: `/story/${slug}/`,
      component,
      context: { id },
    });
  });
};
