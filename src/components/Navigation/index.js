import { useEffect, useState } from 'react';
import { Global, css } from '@emotion/react';
import { Link, graphql, useStaticQuery } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import BurgerMenu from '../BurgerMenu';

import { breakpoints } from '~/utils/styles';

import { Container, Menu, MenuLink, MenuA } from './styles';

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

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <Container aria-label="Main">
      {isMenuOpen && (
        // Stop the page scrolling behind the full-screen mobile menu.
        <Global
          styles={css`
            @media (max-width: ${breakpoints.m - 1}px) {
              body {
                overflow: hidden;
              }
            }
          `}
        />
      )}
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
      <Menu id={MENU_ID} isMenuOpen={isMenuOpen}>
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
      </Menu>
    </Container>
  );
};

export default Navigation;
