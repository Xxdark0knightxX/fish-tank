import { create } from "zustand";
import type { WifiMachine } from "../Pages/ConnectInternetPage/ConnectInternetPage";

interface IServerWifi {
  wifiServer: WifiMachine;
  isLoading:boolean;
  setServerWifi: (wifiServer: WifiMachine,isSetByserver:boolean) => void;
  cbSendNewWifiName:(wifiServer: WifiMachine)=>void;
  setCallbackSendNewWifiName:(cbSendNewWifiName:(wifiServer: WifiMachine)=>void)=>void;
}

export const useIServerWifi = create<IServerWifi>((set,get) => {
    const state:IServerWifi={
        wifiServer: {
            name: "",
            pass: ""
        },
        isLoading:false
        ,
        setServerWifi: function (wifiServer: WifiMachine, isSetByserver: boolean): void {
            set(state=>{
                state.wifiServer = wifiServer;
                state.isLoading = isSetByserver ? false:true;
                return {...state};
            });
            if(!isSetByserver){
                get().cbSendNewWifiName && get().cbSendNewWifiName(get().wifiServer);
            }
        },
        cbSendNewWifiName: function (_wifiServer: WifiMachine): void {

        },
        setCallbackSendNewWifiName: function (cbSendNewWifiName:(wifiServer: WifiMachine)=>void): void {
            set(state=>{
                state.cbSendNewWifiName = cbSendNewWifiName;
                return {...state};
            });
        }
    };
    return {...state};
});
