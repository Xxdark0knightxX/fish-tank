import { create } from "zustand";
import type { TConnected } from "../Pages/ConnectInternetPage/ConnectInternetPage";


export type TConnectReq = { pass: string; name: string };

interface IWifiStore {
  connexted: TConnected;
  isLoading: boolean;
  isConnected: boolean;
  setLoadConnected: (connexted: TConnected) => void;
  cbLoadConnectedWifi: () => void;
  setLoadConnectedWifiCB: (cbLoadConnectedWifi: () => void) => void;
  clickLoadWifi: () => void;

  cbClickConecwifi: ({ pass, name }: TConnectReq) => void;
  setCallbackClickConnectWifi: (
    cbClickConecwifi: ({ pass, name }: TConnectReq) => void
  ) => void;
  clickConnect: ({ pass, name }: TConnectReq) => void;
  setConnectWifi: (data: {
    isConnected: boolean;
    conected: TConnected;
  }) => void;
}

export const useWifiStore = create<IWifiStore>((set, get) => {
  const state: IWifiStore = {
    connexted: {
      wifis: [],
      connectedIp: "",
      connectedName: "",
    },
    isLoading: false,
    isConnected: false,
    cbLoadConnectedWifi: function (): void {},
    setLoadConnectedWifiCB: function (cbLoadConnectedWifi: () => void): void {
      set((state) => {
        state.cbLoadConnectedWifi = cbLoadConnectedWifi;
        return { ...state };
      });
    },
    clickLoadWifi: function (): void {
      set((state) => {
        state.isLoading = true;
        return { ...state };
      });
      get().cbLoadConnectedWifi && get().cbLoadConnectedWifi();
    },
    cbClickConecwifi: function (_data: TConnectReq): void {},
    setCallbackClickConnectWifi: function (
      cbClickConecwifi: ({ pass, name }: TConnectReq) => void
    ): void {
      set((state) => {
        state.cbClickConecwifi = cbClickConecwifi;
        return { ...state };
      });
    },
    clickConnect: function (data: TConnectReq): void {
      set((state) => {
        state.isLoading = true;
        return { ...state };
      });
      get().cbClickConecwifi && get().cbClickConecwifi(data);
    },
    setConnectWifi: function (data: {
      isConnected: boolean;
      conected: TConnected;
    }): void {
      set((state) => {
        state.isConnected = data.isConnected;
        state.connexted = data.conected;
        state.isLoading = false;
        return { ...state };
      });
    },
    setLoadConnected: function (connexted: TConnected): void {
      set((state) => {
        state.connexted = connexted;
        state.isLoading = false;
        return { ...state };
      });
    },
  };
  return { ...state };
});
