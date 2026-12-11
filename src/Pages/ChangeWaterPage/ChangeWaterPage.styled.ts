import styled, { css, keyframes } from "styled-components";
import {
  BtnPrimaryBase,
  BtnSuccessBase,
  ContainerPageBase,
  IConTextCenterBase,
  TextCenterBase,
} from "../../ShareComponent/Template/Template.styled";

export const ChangeWaterPageContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  height: auto;
  border-radius: 10px;
  padding: 5px;
  margin: 2rem 0;
`;

export const ChangeWaterPageHeader = styled(TextCenterBase)`
  height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const ChangeWaterPageExpand = styled.div<{ $isShow: boolean }>`
  background: gray;
  display: grid;
  gap: 1rem;
  transition: all 1s;
  margin-top: 1rem;
  margin-bottom: 1rem;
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

export const ChangeWaterPageExpandHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 4rem;
  border-bottom: 1px solid gray;
`;

export const ChangeWaterPageExpandHeaderText = styled(TextCenterBase)`
  display: grid;
  place-items: center;
  font-size: 1.3rem;
`;

export const ChangeWaterPageBody = styled.div`
  overflow: hidden;
`;

export const ChangeWaterControlContainer = styled.div`
  width: 200px;
  height: 2rem;
  display: grid;
  grid-template-columns: 1fr 7rem;
`;

export const ChangeWaterBodyWrapper = styled.div`
  padding: 10px;
`;

export const ChangeWaterControlSpeedWrapper = styled(IConTextCenterBase)`
  margin-top: 1rem;
`;

export const ChangeWaterControlSpeed = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 2rem;
  gap: 3px;
`;

const animeIsOn = keyframes`
from{
transform:  scaleY(1);
}
to{
transform:  scaleY(1.2);
}
`;

export const BtnFill = styled(BtnSuccessBase)<{ $isOn: boolean }>`
  height: 2rem;
  margin: 10px 0;
  ${({ $isOn }) =>
    $isOn
      ? css`
          animation: ${animeIsOn} 1s infinite;
        `
      : css``}
`;

export const BtnOut = styled(BtnPrimaryBase)<{ $isOn: boolean }>`
  height: 2rem;
  margin: 10px 0;
  ${({ $isOn }) =>
    $isOn
      ? css`
          animation: ${animeIsOn} 1s infinite;
        `
      : css``}
`;
