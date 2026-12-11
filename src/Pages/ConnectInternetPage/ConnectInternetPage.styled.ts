import styled from "styled-components";
import {
  BtnPrimaryBase,
  ContainerPageBase,
  IConTextCenterBase,
  TextCenterBase,
} from "../../ShareComponent/Template/Template.styled";
import { WifiCardContainer } from "./Component/Wifi/WifiConnect.styled";

export const ConnectInternetPageContainer = styled(ContainerPageBase)`
  min-height: 100dvh;
  height: auto;
  border-radius: 10px;
  padding: 5px;
  margin: 2rem 0;
`;

export const ConnectInternetPageHeader = styled(TextCenterBase)`
  min-height: 2rem;
  font-size: 1.3rem;
  font-weight: 900;
  border-bottom: 1px solid gray;
`;

export const ConnectInternetContainer = styled.div`
  min-height: 30dvh;
  border-radius: 10px;
  padding: 5px;
  margin-top: 1rem;
  background: gray;
`;

export const ConnectInternetContainerWifiWraper = styled.div`
  container-type: inline-size;
  @container (width <= 470px) {
    ${WifiCardContainer} {
      grid-template-columns: unset;
      grid-template-rows: 1fr 2rem;
    }
  }
`;

export const ConnectInternetPageHeaderSelect = styled(IConTextCenterBase)`
  min-height: 2rem;
`;

export const ReflashBtn = styled(BtnPrimaryBase)`
  width: 4rem;
  height: 2rem;
  margin: 10px;
`;

export const ConnectInternetMachineNameContainer = styled.div`
  min-height: 2rem;
  border-radius: 10px;
  padding: 5px;
  margin-top: 1rem;
  background: gray;
`;

export const ConnectInternetMachineNameContainerWrapper = styled.div`
  min-height: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr 4rem;
  gap: 5px;
`;

export const ConnectInternetMachineWifi = styled.div`
  min-height: 2rem;
  border-radius: 10px;
  padding: 5px;
  margin-top: 1rem;
  background: gray;
  display: grid;
  grid-template-rows: repeat(5, 2rem);
  gap: 5px;
`;

export const ConnectInternetMachineWifiWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
`;

export const ErrorMsg = styled(TextCenterBase)`
  color: #f40012;
`;
