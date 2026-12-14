import styled from '@emotion/styled';

const MINT = '#7cceb1';

const focusRing = `
  &:focus-visible {
    outline: 3px solid #000;
    outline-offset: 3px;
  }
`;

export const Player = styled.div`
  background: #f4f4f4;
  border-radius: 12px;
  margin: 16px 0;
  padding: 8px 16px 16px;
`;

const track = `
  height: 8px;
  border-radius: 4px;
`;

const thumb = `
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${MINT};
  border: 3px solid #000;
  box-sizing: border-box;
`;

export const Seek = styled.input`
  appearance: none;
  -webkit-appearance: none;
  background: transparent;
  cursor: pointer;
  display: block;
  height: 44px;
  margin: 0;
  width: 100%;

  &:disabled {
    cursor: default;
    opacity: 0.5;
  }

  &::-webkit-slider-runnable-track {
    ${track}
    background: linear-gradient(
      to right,
      #000 var(--progress),
      #c8c8c8 var(--progress)
    );
  }

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    ${thumb}
    margin-top: -10px;
  }

  &::-moz-range-track {
    ${track}
    background: #c8c8c8;
  }

  &::-moz-range-progress {
    ${track}
    background: #000;
  }

  &::-moz-range-thumb {
    ${thumb}
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible::-webkit-slider-thumb {
    box-shadow:
      0 0 0 4px #fff,
      0 0 0 6px #000;
  }

  &:focus-visible::-moz-range-thumb {
    box-shadow:
      0 0 0 4px #fff,
      0 0 0 6px #000;
  }
`;

export const Times = styled.div`
  display: flex;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  margin-top: -4px;
`;

export const Controls = styled.div`
  align-items: center;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  margin-top: 8px;

  .main {
    align-items: center;
    display: flex;
    gap: 20px;
  }
`;

const roundButton = `
  align-items: center;
  border-radius: 50%;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  padding: 0;
  ${focusRing}
`;

export const PlayButton = styled.button`
  ${roundButton}
  background: #000;
  border: 0;
  height: 64px;
  width: 64px;

  svg {
    fill: #fff;
  }

  &:hover {
    background: #333;
  }
`;

export const SkipButton = styled.button`
  ${roundButton}
  background: none;
  border: 0;
  height: 52px;
  width: 52px;

  svg {
    fill: #000;
  }

  &:hover {
    background: ${MINT};
  }
`;

export const SpeedButton = styled.button`
  background: #fff;
  border: 2px solid #000;
  border-radius: 999px;
  cursor: pointer;
  font: inherit;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  font-weight: bold;
  justify-self: end;
  min-height: 44px;
  min-width: 56px;
  padding: 0 12px;
  ${focusRing}

  &:hover {
    background: ${MINT};
  }
`;
