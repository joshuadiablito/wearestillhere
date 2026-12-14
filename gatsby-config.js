/** @type {import('gatsby').GatsbyConfig} */
module.exports = {
  siteMetadata: {
    title: 'We Are Still Here - Photography Exhibition in Bristol, UK',
    description:
      'We Are Still Here invites you into the homes of the HIV/AIDS community through photography and personal stories.',
    author: '@joshuasmickus',
    siteUrl: 'https://www.wearestillhere.net',
    // Baked in at build time, so it is always the year of the latest deploy.
    buildYear: new Date().getFullYear(),
  },
  jsxRuntime: 'automatic',
  plugins: [
    'gatsby-plugin-image',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'stories',
        path: `${__dirname}/content/stories`,
      },
    },
    'gatsby-transformer-remark',
    'gatsby-transformer-sharp',
    'gatsby-plugin-sharp',
    'gatsby-plugin-sitemap',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'We Are Still Here',
        short_name: 'We Are Still Here',
        start_url: '/',
        background_color: '#ffffff',
        theme_color: '#7cceb1',
        display: 'minimal-ui',
        icon: 'src/images/wash.gif',
      },
    },
  ],
};
