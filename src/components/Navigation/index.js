import { useState } from 'react';
import { Link, graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import BurgerMenu from '../BurgerMenu';

import { Container, MenuLink, MenuOverlay, MenuA } from './styles';

const MENU_ID = 'site-menu';

const links = [
  { to: '/', label: 'Our Project' },
  { to: '/our-intention/', label: 'Our Intention' },
  { to: '/our-team/', label: 'Our Team' },
  { to: '/our-participants/', label: 'Our Participants' },
  {
    href: 'http://www.bristolphotofestival.org/we-are-still-here/',
    label: 'Our Exhibition',
  },
  { to: '/our-details/', label: 'Our Details' },
];

const Navigation = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const { logo } = useStaticQuery(graphql`
    query Logo {
      logo: file(relativePath: { eq: "logo.png" }) {
        childImageSharp {
          gatsbyImageData(height: 68, layout: FIXED, placeholder: NONE)
        }
      }
    }
  `);

  const closeMenu = () => setMenuOpen(false);

  return (
    <Container as="nav" aria-label="Main">
      <Link
        to="/"
        title="We Are Still Here - Photography Exhibition in Bristol, UK"
      >
        <GatsbyImage
          image={getImage(logo)}
          alt="We Are Still Here"
          loading="eager"
        />
      </Link>
      <BurgerMenu
        onClick={() => setMenuOpen((open) => !open)}
        isMenuOpen={isMenuOpen}
        controls={MENU_ID}
      />
      <MenuOverlay id={MENU_ID} isMenuOpen={isMenuOpen} inert={!isMenuOpen}>
        {links.map(({ to, href, label }) => (
          <li key={label}>
            {to ? (
              <MenuLink to={to} activeClassName="active" onClick={closeMenu}>
                {label}
              </MenuLink>
            ) : (
              <MenuA
                href={href}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                {label}
              </MenuA>
            )}
          </li>
        ))}
      </MenuOverlay>
    </Container>
  );
};

export default Navigation;
