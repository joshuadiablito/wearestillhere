import styled from '@emotion/styled';

export const StoryTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 400;
  line-height: 1.4;
  margin: 24px 0 12px;
  overflow-wrap: break-word;
`;

export const Transcript = styled.div`
  line-height: 1.6;
  max-width: 70ch;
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

export const StoryNav = styled.nav`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #ddd;

  a {
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  a[rel='next'] {
    margin-left: auto;
  }
`;
