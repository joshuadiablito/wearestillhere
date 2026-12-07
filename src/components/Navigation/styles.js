import styled from '@emotion/styled';
import { Link } from 'gatsby';

import { breakpoints } from '../../utils/styles';

const tablet = `@media (min-width: ${breakpoints.m}px)`;
const desktop = `@media (min-width: ${breakpoints.l}px)`;
const easing = 'cubic-bezier(0.77, 0.2, 0.05, 1)';

export const Container = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  padding: 1.45rem;
  margin: 0 auto;
  max-width: 960px;
`;

// Mobile: a full-screen overlay toggled by the burger button.
// Tablet: a row of links beneath the logo.
// Desktop: a row of links beside the logo.
export const Menu = styled.ul`
  -webkit-font-smoothing: antialiased;
  list-style: none;
  margin: 0;

  position: fixed;
  inset: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  padding: 5rem 1.5rem;
  overflow-y: auto;
  background: #7cceb1;
  transform: translateX(100%);
  visibility: hidden;
  transition:
    transform 0.5s ${easing},
    visibility 0s linear 0.5s;

  ${({ isMenuOpen }) =>
    isMenuOpen &&
    `
      transform: none;
      visibility: visible;
      transition: transform 0.5s ${easing};
    `}

  ${tablet} {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 0.25rem 1.5rem;
    width: 100%;
    padding: 1rem 0 0;
    overflow: visible;
    background: none;
    transform: none;
    visibility: visible;
    transition: none;
  }

  ${desktop} {
    justify-content: flex-end;
    width: auto;
    padding: 0;
  }
`;

const linkStyles = `
  color: #000;
  font-size: 1.75rem;
  font-weight: bold;
  text-decoration: none;
  text-align: center;

  ${tablet} {
    font-size: 1rem;
    text-decoration-thickness: 3px;
    text-underline-offset: 6px;

    &:hover,
    &.active {
      color: #000;
      text-decoration: underline;
      text-decoration-color: #7cceb1;
    }
  }
`;

export const MenuLink = styled(Link)`
  ${linkStyles}
`;

export const MenuA = styled.a`
  ${linkStyles}
`;
