import styled, { css, keyframes } from "styled-components";
import { TextCenterBase } from "../../../../ShareComponent/Template/Template.styled";

export const CardItemContainer = styled.div<{ $isMergControl: boolean }>`
  min-height: 4rem;
  display: grid;
  grid-template-columns: 2rem 2fr 1fr;
  grid-template-rows: 2rem 2rem;
  grid-template-areas: "icon title title" ${({ $isMergControl }) =>
      $isMergControl ? `"text text text"` : `"text text control"`};
  gap: 2px;
  background: gray;
  border-radius: 10px;
  & > * {
    border-radius: 10px;
  }
`;

export const CardItemICon = styled(TextCenterBase)`
  grid-area: icon;
  font-size: 1.5rem;
`;

export const CardItemTitle = styled(TextCenterBase)`
  grid-area: title;
  font-size: 1rem;
  place-items: center start;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const CardItemText = styled(TextCenterBase)`
  grid-area: text;
`;

export const CardItemControl = styled.div`
  grid-area: control;
  display: grid;
  place-items: center end;
`;

const workingAnime = keyframes`
from{
font-size: 0.75rem;
}
to{
font-size: 1.1rem;
}
`;

export const CardControlText = styled.div<{ $isWorking: boolean }>`
  display: grid;
  place-items: center;
  user-select: none;
  height: 2rem;
  ${({ $isWorking }) =>
    $isWorking
      ? css`
          animation: ${workingAnime} 1s infinite alternate;
          color: lime;
        `
      : css``}
`;

export const ControlFeed = styled.div`
  height: 100%;
  display: grid;
  grid-template-columns: 3rem 3rem 1fr;
  gap: 3px;
  & > * {
    display: grid;
    place-items: center;
    user-select: none;
  }
`;

export const ControlFilterTextContainer = styled.div`
  height: 100%;
  width: 100%;
  border-radius: 5px;
  display: grid;
  grid-template-columns: 2fr 1fr;
`;

export const ControlFilterTextContainerText = styled.div`
  display: grid;
  place-items: center;
  user-select: none;
`;


