import styled, { css, keyframes } from "styled-components";
import {
  BtnPrimaryBase,
  BtnSuccessBase,
  BtnWarnBase,
  IConTextCenterBase,
  TextCenterBase,
} from "../Template/Template.styled";

export const FrameAlertGard = styled.div<{ $isShow: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  transition: all 1s;
  background: rgba(0, 0, 0, 0.3);
  z-index: 10000;
  width: 100% !important;
  ${({ $isShow }) =>
    $isShow
      ? css`
          transform: translate(0%, 0%);
        `
      : css`
          transform: translate(0%, 100%);
        `}
`;

export const AlertContainer = styled.div<{ $isShow: boolean }>`
  position: fixed;
  left: 50%;
  z-index: 10001;
  width: clamp(200px, 90%, 400px);
  min-height: 200px;
  max-height: 100vh;
  overflow-y: auto;
  transform: translate(-50%, -50%);
  background: #424242;
  border-radius: 10px;
  border: 1px solid white;
  transition: all 1s;
  ${({ $isShow }) =>
    $isShow
      ? css`
          top: 50%;
        `
      : css`
          top: -100%;
        `}
`;

export const AlertHeader = styled(TextCenterBase)`
  position: sticky;
  top: 0;
  height: 3rem;
  font-size: clamp(1.3rem, 3dvw, 2rem);
  border-bottom: 1px solid white;
  background: #424242;
`;

const animeWarn = keyframes`
from{
transform: scale(1);
}
to{
transform: scale(2);
}
`;

const animeQuestion = keyframes`
0%{
transform: rotate(-20deg);
}
50%{
transform: rotate(0deg);
}
100%{
transform: rotate(20deg);
}
`;

export const AlertIcon = styled(IConTextCenterBase)<{
  $type: "warn" | "question" | "danger" | "check";
}>`
  background: #424242;
  position: sticky;
  top: 3rem;
  height: 30dvh;
  font-size: clamp(5rem, 10dvw, 10rem);
  border-bottom: 1px solid white;
  ${({ $type }) => {
    switch ($type) {
      case "check":
        return css`
          & > svg {
            animation: ${animeQuestion} 1s linear alternate infinite;
          }
          color: lime;
        `;
      case "question":
        return css`
          & > svg {
            animation: ${animeQuestion} 1s linear alternate infinite;
          }
          color: aqua;
        `;
      case "danger":
        return css`
          & > svg {
            animation: ${animeWarn} 2s alternate infinite;
          }
          color: red;
        `;
      case "warn":
        return css`
          & > svg {
            animation: ${animeWarn} 2s alternate infinite;
          }
          color: orange;
        `;
      default:
        return css`
          color: white;
        `;
    }
  }}
`;

export const AlertContent = styled(TextCenterBase)`
  min-height: 3rem;
  padding: 10px;
  font-size: clamp(1.3rem, 3dvw, 2rem);
  margin-bottom: 2rem;
`;

export const AlertButtonContainer = styled.div`
  min-height: 2rem;
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  gap: 5px;
  margin-bottom: 1rem;
  padding: 0 5px;
  & > * {
    flex: 1.3 0 4rem;
  }
`;

export const AlertOkBtn = styled(BtnSuccessBase)`
  font-size: 1.3rem;
  overflow: hidden;
`;

export const AlertDenieBtn = styled(BtnPrimaryBase)`
  font-size: 1.3rem;
  overflow: hidden;
`;

export const AlertCancleBtn = styled(BtnWarnBase)`
  font-size: 1.3rem;
  overflow: hidden;
`;
