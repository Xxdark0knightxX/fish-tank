import styled from "styled-components";
import { IConTextCenterBase } from "../../../../ShareComponent/Template/Template.styled";

export const LightContainer = styled.div`
  margin-top: 1rem;
  border-radius: 10px;
  padding: 5px;
  border: 1px solid white;
  background: gray;
`;

export const LightHeader = styled(IConTextCenterBase)`
  font-size: 1.3rem;
  font-weight: 500;
`;

export const LightExample = styled.div<{ $light: string;$bg: string }>`
  margin: 2rem 0 2rem 50%;
  width: 5rem;
  height: 2rem;
  border-radius: 1rem;
  box-shadow: ${({ $light }) => $light};
  background: ${({$bg})=>$bg};
  color: gray;
  display: grid;
  place-items: center;
  transform: translate(-50%, 0);
`;

export const LightControlContainer = styled.div`
  display: grid;
  grid-template-columns: 5rem 1fr 2rem;
  align-content: center;
  gap: 5px;
  height: 2rem;
  border-bottom: 1px solid gray;
`;


