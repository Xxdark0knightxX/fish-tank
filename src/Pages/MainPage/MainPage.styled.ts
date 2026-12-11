import styled from "styled-components";
import { ContainerPageBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";

export const MainPageContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  margin: 2rem 0;
  padding: 5px;
  border-radius: 10px;
`;

export const MainPageContainerWrapperControl = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 5px;
  margin-top: 1rem;
`;

export const MainPageHeader = styled(TextCenterBase)`
  height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;
