import styled, { css } from "styled-components";

export const SwitchButtonDot = styled.span`
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.75rem;
  transition: all 1s;
  top: 2px;
  font-size: 0.8rem;
  font-weight: 500;

  position: absolute;
  display: grid;
  place-items: center;
`;

export const SwitchButtonContainer = styled.span<{ $isOn: boolean }>`
  width: 4rem;
  height: 2rem;
  border-radius: 0.75rem;
  background: #8c989f;
  display: inline-block;
  position: relative;

  ${({ $isOn }) =>
    $isOn
      ? css`
          border: 2px solid #0ee70d;
          & > ${SwitchButtonDot} {
            background: #0ee70d;
            color: white;
            left: calc(4rem - 1.5rem - 8px);
            box-shadow: 0 0 5px #0ee70d;
          }
        `
      : css`
          border: 2px solid gray;
          & > ${SwitchButtonDot} {
            left: 4px;
            background: #353338;
            color: white;
          }
        `}
`;
