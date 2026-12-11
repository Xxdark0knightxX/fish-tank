import styled, { css } from "styled-components";

export const SelectTimePopupContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.5);
`;

export const SelectTimePopupBox = styled.div`
  position: fixed;
  top: 2rem;
  left: 50%;
  bottom: 2rem;
  transform: translate(-50%, 0);
  display: grid;
  grid-template-rows: 2rem calc(100dvh - 4rem - 4rem - 15px - 2rem) 2rem 2rem;
  gap: 5px;
  background: white;
  border-radius: 10px;
  z-index: 10001;
  width: clamp(200px, 90dvw, 810px);
`;

export const SelectTimePopupBoxHeader = styled.div`
  font-size: 1.3rem;
  font-weight: 900;
  display: grid;
  place-items: center;
  background: gray;
  color: white;
  border-radius: 10px 10px 0 0;
`;

export const SelectTimePopupBoxBody = styled.div`
  margin: 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;

  gap: 10px;
  `;

export const SelectTimePopupBoxBodyItemHeaderHH = styled.div`
  border-bottom: 1px solid gray;
  display: grid;
  place-items: center;
  font-size: 1.3rem;
  font-weight: 500;
  background: gray;
  position: sticky;
  color: white;
  top: 0;
`;

export const SelectTimePopupBoxBodyItemHeaderMM = styled(
  SelectTimePopupBoxBodyItemHeaderHH
)``;

export const SelectTimePopupBoxBodyHHContainer = styled.div`
  overflow-y: auto;
  margin: 5px;
  border: 1px solid gray;
  border-radius: 5px;
`;

export const SelectTimePopupBoxBodyMMContainer = styled(
  SelectTimePopupBoxBodyHHContainer
)``;

export const SelectTimePopupBoxBodyItem = styled.div<{
  $isSelected: boolean;
}>`
  height: 2rem;
  display: grid;
  place-items: center;
  font-size: 1.1rem;
  font-weight: 500;
  border-bottom:1px solid gray ;
  &:nth-child(1) {
    margin-top: 0;
  }
  ${({ $isSelected }) =>
    $isSelected
      ? css`
          background: lime;
          color: white;
        `
      : css`
          background: white;
          color: black;
        `};
`;

export const SelectTimePopupBoxFooter = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  border-radius: 0 0 10px 10px;
  & > *{
    margin: 0 1rem;
  }
`;

