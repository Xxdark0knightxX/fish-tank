import styled, { css } from "styled-components";
import { BtnDangerBase, TextCenterBase } from "../Template/Template.styled";

export const TimePickerControlContainer = styled.div<{ $isOn: boolean }>`
  background: gray;
  border-radius: 10px;

  padding: 3px;
  margin: 5px;
  ${({ $isOn }) =>
    $isOn
      ? css`
          border: 1px solid lime;
          box-shadow: inset 0 0 5px lime;
        `
      : css`
          border: 1px solid gray;
          box-shadow: inset 0 0 5px gray;
        `}
  & > * {
    border-radius: 10px;
    min-width: 0;
  }
`;

export const TimePickerControlHeader = styled.div`
  height: 2rem;
  display: grid;
  grid-template-columns: 2rem calc(100% - 6rem - 9px) 2rem 2rem;
  gap: 3px;
  border-bottom: 1px solid gray;
  border-radius: 10px 10px 0 0;
`;

export const TimePickerControlHeaderNo = styled.span`
  padding: 7px 5px;
  font-weight: 900;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: white;
`;

export const TimePickerControlHeaderName = styled.div`
  padding: 7px 0;
  font-weight: 900;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: white;
`;

export const TimePickerControlHeaderEditBtn = styled(TextCenterBase)<{
  $isEdit: boolean;
}>`
  ${({ $isEdit }) =>
    $isEdit
      ? css`
          background: lime;
        `
      : css`
          background: #f5ac00;
        `}

  border-radius: 50%;
  border: 1px solid gray;
  font-size: 1.3rem;
`;

export const TimePickerControlHeaderDeleteBtn = styled(BtnDangerBase)`
  border-radius: 50%;
  border: 1px solid gray;
  font-size: 1.3rem;
`;

export const TimePickerControlTimeContainer = styled.div`
  margin-top: 3px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 5px;
  align-items: center;
  overflow: hidden;
  height: calc(2rem + 1px);
  border-bottom: 1px solid gray;
  border-radius: 0;
  & > * {
    flex-grow: 0;
    flex-shrink: 0;
  }
`;

export const TimePickerControlTimeWrapperContainer = styled.div`
  height: 2rem;
  display: grid;
  grid-template-columns: 3rem 1.5rem 0.5rem 1.5rem;
  align-content: center;
  gap: 2px;
  user-select: none;
`;

export const TimePickerTime = styled.span`
  font-size: 1.3rem;
  display: grid;
  place-items: center;
  font-weight: 500;
  color: white;
  &:nth-child(2) {
    border-radius: 5px;
    border: 1px solid white;
  }
  &:nth-child(4) {
    border-radius: 5px;
    border: 1px solid white;
  }
`;

export const TimePickerControlDayContainer = styled.div`
  margin-top: 3px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 3px;
  align-items: center;
  overflow: hidden;
  height: 2rem;
  & > * {
    flex: 0 0 2rem;
  }
`;

export const TimePickerControlDayBtn = styled.div<{ $isActive: boolean }>`
  height: 2rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font-size: 1.2rem;
  font-weight: 500;
  user-select: none;
  color: white;
  ${({ $isActive }) =>
    $isActive
      ? css`
          background: black;
          border: 2px solid orange;
        `
      : css`
          background: gray;
          border: 2px solid white;
        `};
`;
