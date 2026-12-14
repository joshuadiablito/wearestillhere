import styled from '@emotion/styled';

export const Container = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-top: 2px solid black;
  bottom: 0;
  font-size: 0.8rem;
  position: fixed;
  width: 100%;
  z-index: 10;
`;

export const Centred = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  justify-content: center;
  line-height: 1.5;
  margin: 0 auto;
  max-width: 800px;
  padding: 12px;

  p {
    flex: 1 1 300px;
    margin: 0;
  }
`;

export const Buttons = styled.div`
  display: flex;
  gap: 8px;
`;

export const Button = styled.button`
  background: white;
  border: 2px solid black;
  cursor: pointer;
  font: inherit;
  font-weight: bold;
  padding: 4px 12px;

  &:hover,
  &:focus-visible {
    background: #7cceb1;
  }
`;
