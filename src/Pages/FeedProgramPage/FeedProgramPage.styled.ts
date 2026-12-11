import styled from "styled-components";
import { BtnPrimaryBase, BtnSuccessBase, ContainerPageBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";

export const FeedProgramContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  margin: 2rem 0;
  padding: 5px;
  border-radius: 10px;
`;

export const FeedProgramHeader = styled(TextCenterBase)`
  height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const SaveFeedProgramBtn = styled(BtnSuccessBase)`
  position: sticky;
  top: 0;
  height: 2rem;
  margin: 10px;
  z-index: 200;
`;

export const AddFeedProgramBtn = styled(BtnPrimaryBase)`
  position: sticky;
  top: calc(2rem + 2px);
  height: 2rem;
  margin: 10px;
  z-index: 200;
`;

export const FeedPageContainerWrapper = styled.div`
  border-radius: 10px;
  margin: 1rem 0;
  border: 1px solid gray;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
`;

export const FeedControlContainer = styled.div`
  margin-top: 3px;
  display: grid;
  grid-template-columns: 1fr 5rem;
  height: 2rem;
`;
