import styled from "styled-components";
import {
  BtnPrimaryBase,
  BtnSuccessBase,
  ContainerPageBase,
  TextCenterBase,
} from "../../ShareComponent/Template/Template.styled";

export const LightPageContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  height: auto;
  border-radius: 10px;
  padding: 5px;
  margin: 2rem 0;
`;

export const LightPageHeader = styled(TextCenterBase)`
  height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const LightPageContainerWrapper = styled.div`
  transition: all 1s;
  border-radius: 10px;
  margin: 1rem 0;
  border: 1px solid gray;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
`;

export const LightControlContainer = styled.div`
  margin-top: 3px;
  display: grid;
  grid-template-columns: 1fr 4rem 1fr;
  height: 2rem;
`;

export const LightSaveBtn = styled(BtnSuccessBase)`
  margin-top: 10px;
  height: 2rem;
`;

export const LightAddProgramBtn = styled(BtnPrimaryBase)`
  margin-top: 10px;
  height: 2rem;
`;
