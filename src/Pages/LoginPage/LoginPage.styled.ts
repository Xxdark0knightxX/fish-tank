import styled, { css } from "styled-components";
import { TextCenterBase } from "../../ShareComponent/Template/Template.styled";

export const LoginDetailContainer = styled.div`
  width: 100%;
  margin: 5%;
  background: white;
  border-radius: 10px;
  overflow: hidden;
`;

export const LoginDetailContainerItemBanner = styled.div`
  min-height: 4rem;
  display: grid;
  place-items: center;
  font-size: clamp(1.3rem, 4dvw, 3rem);
  font-weight: 900;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 10px 10px 0 0;
`;

export const LoginPageMachineName = styled(TextCenterBase)`
  min-height: 3rem;
  font-size: clamp(1rem, 3dvw, 2.5rem);
  font-weight: 500;
  background: rgba(0, 0, 0, 0.5);
`;

export const LoginDetailContainerItem = styled.div<{ $isShow: boolean }>`
  display: grid;
  transition: all 1s;
  margin: 5px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.3);
  & > * {
    border-radius: 10px 10px;
  }
  ${({ $isShow }) =>
    $isShow
      ? css`
          grid-template-rows: 3rem 1fr;
        `
      : css`
          grid-template-rows: 3rem 0fr;
        `}
`;

export const LoginDetailContainerItemHeader = styled.div`
  display: grid;
  place-items: center start;
  font-size: clamp(1rem, 2dvw, 3rem);
  background: rgba(0, 0, 0, 0.3);
`;

export const LoginDetailContainerItemBody = styled.div`
  overflow: hidden;
`;

export const LoginDetailContainerItemBodyWrapper = styled.div`
  margin: 10px;
  word-wrap: break-word;
  font-size: clamp(0.75rem, 2dvw, 1.2rem);
`;

export const LoginSideContainer = styled.div<{ $isShow: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  background: #262626;
  transition: all 1s;
  width: clamp(200px,100vw , 429px);
  z-index: 1000;
  gap: 1rem;
  ${({ $isShow }) =>
    $isShow
      ? css`
          transform: translate(0, 0);
        `
      : css`
          transform: translate(100%, 0);
        `}
`;

export const LoginSideCloseBtn = styled.div`
  display: grid;
  place-items: center;
  border: 1px solid gray;
  color: lime;
  border-radius: 5px;
  margin: 0 5px;
  height: 2rem;
`;

export const LoginSideShowBtn = styled.div`
  position: fixed;
  top: 0;
  left: -4rem;
  height: 2rem;
  width: 4rem;
  font-size: 1.3rem;
  font-weight: 500;
  display: grid;
  place-items: center;
  background: #262626;
  color: lime;
  border-radius: 5px 0 0 5px;
`;

export const LoginFormContainer = styled.div`
  margin: 1rem;
  display: grid;
  grid-template-rows: 2rem 3rem 2rem 2rem 2rem 2rem 2rem 2rem 2rem 4rem;
  gap: 5px;
  border-radius: 10px;
  border: 1px solid gray;
`;

export const LoginFormHeader = styled.div`
  font-size: 1.3rem;
  font-weight: 900;
  background: red;
  display: grid;
  place-items: center;
  border-radius: 10px 10px 0 0;
  background: rgba(255, 255, 255, 0.3);
  color: white;
`;

export const LoginFormLabel = styled.div`
  display: grid;
  place-items: center start;
  color: white;
  margin: 0 10px;
`;

export const LoginFormLabelSpan = styled.span`
  display: grid;
  place-items: center start;
  color: red;
  margin: 0 10px;
  font-size: 0.75rem;
`;

export const LoginFormInput = styled.input`
  border-radius: 5px;
  padding: 3px;
  outline: none;
  margin: 0 10px;
`;

export const LoginFormBtn = styled.div`
  border-radius: 5px;
  outline: none;
  border: none;
  margin: 0 10px;
  display: grid;
  place-items: center;
  background: violet;
`;
