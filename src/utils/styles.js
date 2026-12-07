import styled from '@emotion/styled';
import { Global, css } from '@emotion/react';

export const breakpoints = {
  s: 576,
  m: 768,
  l: 992,
  xl: 1200,
};

export const GlobalStyle = () => (
  <Global
    styles={css`
      body {
        margin: 0;
        font-family: 'Arimo', sans-serif;
      }
      html {
        -webkit-text-size-adjust: 100%;
        text-size-adjust: 100%;
      }
      #___gatsby {
        overflow-x: hidden;
        position: relative;
      }
      a {
        color: #000;
        font-weight: bold;
      }
      a.active {
        color: #fff;
        font-weight: bolder;
      }
    `}
  />
);

export const Title = styled.h1`
  margin: 0 0 12px;
`;

export const Container = styled.div`
  margin: 0 auto;
  max-width: 960px;
`;

export const TwoColumnGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2rem 1fr;
  grid-template-areas: 'left . right';

  @media (max-width: ${breakpoints.s}px) {
    display: block;
  }
`;

export const GridLeft = styled.div`
  grid-area: left;
`;

export const GridRight = styled.div`
  grid-area: right;
`;

export const MainContent = styled.article`
  margin-bottom: 40px;

  @media (max-width: ${breakpoints.l}px) {
    margin-bottom: 20px;
  }
`;

export const ProjectInfo = styled.p`
  font-size: 0.9rem;
  padding: 0;
  margin: 0 0 12px;
`;

export const ImageContainer = styled.div`
  max-width: 400px;
`;
