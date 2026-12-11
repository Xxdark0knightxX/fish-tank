import styled, { css } from "styled-components";
import {
  BtnSuccessBase,
  ContainerPageBase,
  IConTextCenterBase,
  TextCenterBase,
} from "../../ShareComponent/Template/Template.styled";

export const FilterContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  height: auto;
  border-radius: 10px;
  padding: 5px;
  margin: 2rem 0;
`;

export const FilterHeader = styled(TextCenterBase)`
  height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const FilterUVContainer = styled.div`
  background: gray;
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr 4rem;
  margin-top: 1rem;
  border: 1px solid gray;
  border-radius: 10px;
`;

export const FilterControlExpand = styled.div<{ $isShow: boolean }>`
  background: gray;
  display: grid;
  gap: 1rem;
  transition: all 1s;
  margin-top: 1rem;
  border: 1px solid gray;
  border-radius: 10px;
  ${({ $isShow }) =>
    $isShow
      ? css`
          grid-template-rows: 2rem 1fr;
        `
      : css`
          grid-template-rows: 2rem 0fr;
        `}
`;

export const FilterControlExpandHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 4rem;
  border-bottom: 1px solid white;
`;

export const FilterControlExpandHeaderText = styled(TextCenterBase)`
  font-size: 1.3rem;
`;

export const FilterBody = styled.div`
  overflow: hidden;
`;

export const FilterBodyWrapper = styled.div`
  padding: 5px;
`;

export const FilterBodyControl = styled.div`
  min-height: 2rem;
  display: grid;
  grid-template-columns: 1fr 4rem;
  gap: 3px;
  border-bottom: 1px solid white;
  & > * {
    display: grid;
    place-items: center;
  }
`;

export const FilterControlSpeedWrapper = styled(IConTextCenterBase)`
  margin-top: 1rem;
`;

export const FilterControlSpeed = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 2rem;
  gap: 3px;
  & > * {
    display: grid;
    place-items: center;
  }
`;

export const FilterControlResetFilter = styled(BtnSuccessBase)`
  height: 2rem;
  margin-top: 1rem;
  border-radius: 5px;
`;
