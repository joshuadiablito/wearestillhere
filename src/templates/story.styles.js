import styled from '@emotion/styled';

export const StoryTitle = styled.h2`
  font-size: 1.5rem;
  margin: 12px 0;
  overflow-wrap: break-word;
  font-family: 'Helvetica', sans-serif;
  font-weight: 400;
  line-height: 1.4;
`;

export const StoryDescription = styled.div`
  font-family: 'Helvetica', sans-serif;
  font-weight: 300;
  max-height: 400px;
  overflow-y: auto;
`;

export const Breadcrumbs = styled.nav`
  font-size: 0.9rem;
  padding-bottom: 12px;

  a {
    text-decoration: none;

    &:hover {
      border-bottom: 1px solid black;
    }
  }
`;
