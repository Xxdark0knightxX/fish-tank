import styled from "styled-components";
import { BtnPrimaryBase, IConTextCenterBase } from "../../../../../ShareComponent/Template/Template.styled";

export const GraphContainer = styled.div<{ $isShow: boolean }>`
  padding: 5px;
  border: 1px solid white;
  border-radius: 10px;
  transition: all 1s;
  margin-top: 1rem;
  background: gray;

  display: grid;
  grid-template-rows: 2rem ${({ $isShow }) => ($isShow ? "1fr" : "0fr")};
  gap: 5px;
`;

export const GraphHeader = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const GraphHeaderText = styled(IConTextCenterBase)`
  font-size: 1.3rem;
  font-weight: 500;
`;

export const GraphHeaderButton = styled(BtnPrimaryBase)`
  width: 4rem !important;
`;

export const GraphBody = styled.div`
  overflow: hidden;
  border-radius: 10px;
`;
