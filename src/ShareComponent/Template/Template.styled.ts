import styled from "styled-components";

export const ContainerPageBase = styled.div`
  background: #262626;
`;

export const InputBase = styled.input`
  padding: 3px;
  border-radius: 5px;
  border: 1px solid white;
  background: #52fcfc;
  color: gray;
  outline: none;
  min-width: 0;
`;

export const TextCenterBase = styled.div`
  display: grid;
  place-items: center;
  color: white;
`;

export const IConTextCenterBase = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  color: white;
  overflow: hidden;
  flex-wrap: nowrap;
`;

export const RangeInputBase = styled.input.attrs({
  type: "range",
})`
  border-radius: 5px;
  border: 1px solid gray;
  outline: none;
`;

export const SelectBase = styled.select`
  border-radius: 5px;
  border: 1px solid gray;
  padding: 3px;
  background: #44bdcc;
  color: white;
  box-shadow: 0 0 10px #44bdcc;
`;

export const BtnPrimaryBase = styled(IConTextCenterBase)`
  background: #44bdcc;
  color: white;
  box-shadow: 0 0 15px #44bdcc;
  border-radius: 5px;
  user-select: none;
`;

export const BtnSuccessBase = styled(IConTextCenterBase)`
  background: lime;
  color: white;
  box-shadow: 0 0 15px lime;
  border-radius: 5px;
  user-select: none;
`;

export const BtnSecoundDaryBasee = styled(IConTextCenterBase)`
  background: #c4e92b;
  color: white;
  box-shadow: 0 0 15px #c4e92b;
  border-radius: 5px;
  user-select: none;
`;

export const BtnWarnBase = styled(IConTextCenterBase)`
  background: #f5ac00;
  color: white;
  box-shadow: 0 0 15px #f5ac00;
  border-radius: 5px;
  user-select: none;
`;

export const BtnDangerBase = styled(IConTextCenterBase)`
  background: #e53130;
  color: white;
  box-shadow: 0 0 15px #e53130;
  border-radius: 5px;
  user-select: none;
`;
