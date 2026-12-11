import styled from "styled-components";
import {
  BtnSuccessBase,
  ContainerPageBase,
  TextCenterBase,
} from "../../ShareComponent/Template/Template.styled";

export const SetTimeContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  margin: 2rem 0;
  padding: 5px;
  border-radius: 10px;
`;

export const SetTimeHeader = styled(TextCenterBase)`
  height: 2rem;
  display: grid;
  place-items: center;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const SetTimeDateContainer = styled.div`
  background: gray;
  border-radius: 10px;
  margin-top: 1rem;
  display: grid;
  place-items: center;
`;

export const SetTimeDateCurrentDate = styled(TextCenterBase)`
  background: gray;
  border-radius: 10px;
  margin-top: 1rem;
  height: 2rem;
`;

export const SetTimeDate = styled.div`
  height: 2rem;
  display: grid;
  grid-template-columns: 7rem 4rem 0.5rem 3rem 0.5rem 3rem 0.5rem 4rem;
  gap: 3px;
  & > * {
    font-size: 1.1rem;
  }
`;

export const SetTimeBtn = styled(BtnSuccessBase)`
  margin-top: 1rem;
  height: 2rem;
  font-size: 1.3rem;
`;
