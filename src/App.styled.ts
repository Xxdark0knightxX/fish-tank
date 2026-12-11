import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  min-height: 100dvh;
  background: #424242;

  display: flex;
  flex-direction: row;
  justify-content: center;

  & > *{
    width: clamp(200px,90dvw,810px);
  }
`;
