import styled, { css } from "styled-components";
import { BtnSuccessBase, ContainerPageBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";

export const TempContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  margin: 2rem 0;
  padding: 5px;
  border-radius: 10px;
`;

export const TempHeader = styled(TextCenterBase)`
  height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const TempControlExpand = styled.div<{ $isShow: boolean }>`
  display: grid;
  gap: 1rem;
  transition: all 1s;
  margin-top: 1rem;
  border: 1px solid gray;
  border-radius: 10px;
  background: gray;
  ${({ $isShow }) =>
    $isShow
      ? css`
          grid-template-rows: 2rem 1fr;
        `
      : css`
          grid-template-rows: 2rem 0fr;
        `}
`;

export const TempControlExpandHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 4rem;
    border-bottom: 1px solid gray;
`;

export const TempControlExpandHeaderText = styled(TextCenterBase)`
  font-size: 1.3rem;
`;

export const TempBody = styled.div`
  overflow: hidden;
`;

export const TempControlTemp = styled(TempControlExpand)`
  margin: 1rem;
`;

export const TempChoose = styled.div`
  display: grid;
  grid-template-columns: 4rem 1fr;
  gap: 3px;
  & > span {
    display: grid;
    place-items: center start;
  }
`;

export const TempChooseBody = styled(TempBody)`
  max-height: 60dvh;
  overflow-y: auto;
`;

export const TempControlInputContainer = styled.div`
  height: 2rem;
  display: grid;
  grid-template-columns: 6rem 1fr 2rem;
  & > span {
    font-size: 0.75rem;
    display: grid;
    place-items: center;
  }
`;

export const TempControlInput = styled.input.attrs({ type: "range" })``;

export const FishTypeContainer = styled.div<{
  $isShow: boolean;
  $isSelected: boolean;
}>`
  display: grid;
  transition: all 1s;
  margin: 3px;
  border-radius: 10px;
  border: 1px solid white;
  & > * {
    border-radius: 10px;
  }
  ${({ $isShow }) =>
    $isShow
      ? css`
          grid-template-rows: 2rem 1fr;
        `
      : css`
          grid-template-rows: 2rem 0fr;
        `}
  ${({ $isSelected }) =>
    $isSelected
      ? css`
          box-shadow: inset 0 0 15px lime;
        `
      : css``}
`;

export const FishTypeHeader = styled(TextCenterBase)`
  border-bottom: 1px solid white;
  border-radius: 10px 10px 0 0;
  user-select: none;
`;

export const FishTypeBody = styled.div`
  overflow: hidden;
  max-height: 350px;
`;

export const FishTypeBodySelectBtn = styled(BtnSuccessBase)`
  height: 2rem;
  margin: 10px;
`;

export const FishTypeBodyDetail = styled.div`
  word-wrap: break-word;
  margin: 1rem;
  overflow-y: auto;
  height: 100%;
  color: white;
`;