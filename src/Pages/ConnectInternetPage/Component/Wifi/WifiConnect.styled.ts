import styled, { css } from "styled-components";
import {
  IConTextCenterBase,
  InputBase,
} from "../../../../ShareComponent/Template/Template.styled";

export const WifiCardContainer = styled.div<{ $isConnected: boolean }>`
  display: grid;
  grid-template-columns: 1fr 5rem;
  gap: 3px;
  min-height: 2rem;
  border-bottom: 1px solid white;
  border-radius: 5px;
  margin: 3px 0;
  ${({ $isConnected }) =>
    $isConnected
      ? css`
          border: 1px solid lime;
        `
      : css`
          border: 1px solid white;
        `}
`;

export const WifiWrapperText = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(100px, 1fr));
  gap: 3px;
  & > ${IConTextCenterBase} {
    justify-content: start;
  }
`;

export const WifiCardControl = styled.div<{ $isShow: boolean }>`
  display: grid;
  transition: all 2s;
  & > ${IConTextCenterBase} {
    justify-content: start;
  }
  ${({ $isShow }) =>
    $isShow
      ? css`
          grid-template-rows: 1fr 2rem;
          & > ${WifiWrapperText} > ${IConTextCenterBase} {
            font-size: 0.75rem;
          }
        `
      : css`
          grid-template-rows: 1fr 0fr;
          & > ${WifiWrapperText} > ${IConTextCenterBase} {
            font-size: clamp(0.8rem, 1.5vw, 1.2rem);
          }
        `}
`;

export const WifiPasswordWrapper = styled.div`
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 2rem;
  gap: 5px;
`;

export const WifiPassword = styled(InputBase).attrs<{ $show: boolean }>(
  ({ $show }) => ($show ? { type: "text" } : { type: "password" })
)`
  font-size: 1.1rem;
`;
