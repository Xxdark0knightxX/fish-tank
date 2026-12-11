import { create } from "zustand";

interface IMechinName {
  name: string;
  isLoading: boolean;
  setName: (name: string, isSetByServer: boolean) => void;
  cbSendName: (name: string) => void;
  setCallbackSendName: (cbSendName: (name: string) => void) => void;
}

export const useMechinName = create<IMechinName>((set, get) => {
  const state: IMechinName = {
    name: "",
    isLoading: false,
    setName: function (name: string, isSetByServer: boolean): void {
      set((state) => {
        state.isLoading = isSetByServer ? false : true;
        state.name = name;
        return { ...state };
      });
      if (!isSetByServer) {
        get().cbSendName && get().cbSendName(name);
      }
    },
    cbSendName: function (_name: string): void {},
    setCallbackSendName: function (cbSendName: (name: string) => void): void {
      set((state) => {
        state.cbSendName = cbSendName;
        return { ...state };
      });
    },
  };

  return { ...state };
});
