import styled from "styled-components";
import {
  ContainerPageBase,
  TextCenterBase,
} from "../../ShareComponent/Template/Template.styled";

export const ChangePasswordPageContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  height: auto;
  border-radius: 10px;
  padding: 5px;
  margin: 2rem 0;
`;

export const ChangePasswordPageHeader = styled(TextCenterBase)`
  min-height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const ChangePasswordPageContainerForm = styled(TextCenterBase)`
  margin: 10% 0;
  border-radius: 10px;
  padding: 5%;
`;

export const ChangePasswordPageContainerFormHeader = styled(TextCenterBase)`
  font-size: 1.3rem;
  font-weight: 500;
`;

export const ChangePasswordPageForm = styled.div`
  width: clamp(200px, 90%, 350px);
  border-radius: 10px;
  padding: 5%;
  background: gray;
  display: grid;
  grid-template-rows: 3rem 2rem 2rem 2rem 1rem 2rem 2rem 1rem 2rem 2rem 1rem 4rem 2rem 3rem;
  gap: 5px;
`;

export const ChangePasswordPageFormLabel = styled(TextCenterBase)`
  place-items: center start;
`;

export const ChangePasswordPageFormLabelError = styled(TextCenterBase)`
  place-items: center start;
  color: red;
`;
