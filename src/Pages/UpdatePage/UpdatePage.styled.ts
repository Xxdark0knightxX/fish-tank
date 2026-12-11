import styled from "styled-components";
import {
  BtnDangerBase,
  BtnPrimaryBase,
  BtnSuccessBase,
  ContainerPageBase,
  TextCenterBase,
} from "../../ShareComponent/Template/Template.styled";

export const UpdatePageContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  height: auto;
  border-radius: 10px;
  padding: 5px;
  margin: 2rem 0;
`;

export const UpdatePageHeader = styled(TextCenterBase)`
  min-height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const UpdatePageTitle = styled(TextCenterBase)`
  font-size: 1.1rem;
  font-weight: 500;
  min-height: 2rem;
  padding: 5px;
`;

export const Errors = styled(TextCenterBase)`
  color: red;
`;

export const UploadFileControlContainer = styled.div`
  display: grid;
  grid-template-columns: 9rem 1fr 1fr 4rem;
  gap: 5px;
  min-height: 2rem;
  margin: 1rem;
  border-bottom: 1px solid white;
`;
export const UpdatePageForm = styled.form`
  margin-top: 1rem;
  background: gray;
  border-radius: 10px;
  container-type: inline-size;

  @container (width < 500px) {
    ${UploadFileControlContainer} {
      grid-template-columns: unset;
      grid-template-rows: 2rem 1fr 1fr 2rem;
    }
  }
`;
export const ChooseFileBtn = styled(BtnPrimaryBase)``;

export const SubmitUploadFileBtn = styled(BtnSuccessBase)`
  height: 2rem;
  margin: 1rem;
`;

export const UpdatePageAbout = styled.div`
  margin-top: 1rem;
  background: gray;
  border-radius: 10px;
  padding: 10px;
  & > * {
    margin-top: 1rem;
  }
`;

export const UpdatePageReset = styled(BtnDangerBase)`
  height: 2rem;
  font-weight: 900;
`;
