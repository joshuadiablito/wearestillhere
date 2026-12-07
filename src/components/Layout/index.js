import styled from '@emotion/styled';
import { Link, graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import CookiePolicy from '~/components/CookiePolicy';
import { resetConsent } from '~/utils/consent';
import Navigation from '~/components/Navigation';
import {
  breakpoints,
  GlobalStyle,
  TwoColumnGrid,
  GridLeft,
  GridRight,
} from '~/utils/styles';

// Ordered as they appear in the footer.
const sponsorLinks = {
  'bristol-photo-festival.png': {
    href: 'https://bristolphotofestival.org/',
    title: 'Bristol Photo Festival',
  },
  'brigstow-institute-uob.png': {
    href: 'https://www.bristol.ac.uk/brigstow/',
    title: 'Brigstow Institute - University of Bristol',
  },
  'aspectus.jpg': {
    href: 'https://aspect-us.com/',
    title: 'Aspectus',
  },
  'diablito-development.png': {
    href: 'https://diablitodevelopment.com/',
    title: 'Diablito Development',
  },
  'scioltio.png': {
    title: 'Scioltio Audio & Visual',
  },
};

const socialLinks = {
  'facebook.png': {
    href: 'https://www.facebook.com/wearestillherestories',
    title: 'Facebook',
  },
  'instagram.png': {
    href: 'https://www.instagram.com/wearestillherestories/',
    title: 'Instagram',
  },
  'youtube.png': {
    href: 'https://www.youtube.com/channel/UC3OMFFNjJTLsQPyvt58t_AA',
    title: 'YouTube',
  },
};

const sortBy = (order) => (a, b) =>
  order.indexOf(a.base) - order.indexOf(b.base);

const Wrapper = styled.div`
  margin: 0 auto;
  max-width: 960px;
  padding: 0 1.0875rem 1.45rem;
`;

const Footer = styled.footer`
  font-size: 0.8rem;
  margin-top: 32px;
`;

const LogoLink = styled.a`
  display: inline-block;
  padding: 0 12px 12px 0;
`;

const TextButton = styled.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-weight: bold;
  padding: 0;
  text-decoration: underline;
`;

const FloatRight = styled.div`
  float: right;

  @media (max-width: ${breakpoints.s}px) {
    float: none;
    padding-top: 0;
  }
`;

const FooterLogo = ({ image, href, title }) => (
  <LogoLink
    as={href ? 'a' : 'span'}
    href={href}
    target={href ? '_blank' : undefined}
    rel={href ? 'noreferrer' : undefined}
    title={title}
  >
    <GatsbyImage image={getImage(image)} alt={title} />
  </LogoLink>
);

const Layout = ({ children }) => {
  const { site, social, sponsors } = useStaticQuery(graphql`
    query Layout {
      site {
        siteMetadata {
          buildYear
        }
      }
      social: allFile(filter: { relativeDirectory: { eq: "social" } }) {
        nodes {
          base
          childImageSharp {
            gatsbyImageData(height: 40, layout: FIXED, placeholder: NONE)
          }
        }
      }
      sponsors: allFile(filter: { relativeDirectory: { eq: "sponsors" } }) {
        nodes {
          base
          childImageSharp {
            gatsbyImageData(height: 64, layout: FIXED, placeholder: NONE)
          }
        }
      }
    }
  `);

  return (
    <>
      <GlobalStyle />
      <Navigation />
      <Wrapper>
        <main>{children}</main>
        <Footer>
          <TwoColumnGrid>
            <GridLeft>
              {[...sponsors.nodes]
                .sort(sortBy(Object.keys(sponsorLinks)))
                .map((node) => (
                  <FooterLogo
                    key={node.base}
                    image={node}
                    {...sponsorLinks[node.base]}
                  />
                ))}
            </GridLeft>
            <GridRight>
              <FloatRight>
                {[...social.nodes]
                  .sort(sortBy(Object.keys(socialLinks)))
                  .map((node) => (
                    <FooterLogo
                      key={node.base}
                      image={node}
                      {...socialLinks[node.base]}
                    />
                  ))}
              </FloatRight>
            </GridRight>
          </TwoColumnGrid>
          <p>
            &copy; We Are Still Here 2021&ndash;{site.siteMetadata.buildYear} |{' '}
            <Link to="/privacy/">Privacy Policy</Link> |{' '}
            <TextButton type="button" onClick={resetConsent}>
              Cookie settings
            </TextButton>
          </p>
        </Footer>
      </Wrapper>
      <CookiePolicy />
    </>
  );
};

export default Layout;
