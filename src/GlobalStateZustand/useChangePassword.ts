import { create } from "zustand";
import type { TChangePass } from "../Pages/ChangePasswordPage/ChangePasswordPage";

interface IChangePassword {
  isChanged: boolean;
  isLoading: boolean;
  cbSendNewUserPassToserver: (change: TChangePass) => void;
  setCallbackSendNewUserPassToserver: (
    cbSendNewUserPassToserver: (change: TChangePass) => void
  ) => void;
  sendNewUserPassToserver: (change: TChangePass) => void;
  setSended: () => void;
}

export const useChangePassword = create<IChangePassword>((set, get) => {
  const state: IChangePassword = {
    isChanged: false,
    isLoading: false,
    cbSendNewUserPassToserver: function (_change: TChangePass): void {},
    setCallbackSendNewUserPassToserver: function (
      cbSendNewUserPassToserver: (change: TChangePass) => void
    ): void {
      set((state) => {
        state.cbSendNewUserPassToserver = cbSendNewUserPassToserver;
        return { ...state };
      });
    },
    sendNewUserPassToserver: function (change: TChangePass): void {
      set((state) => {
        state.isChanged = false;
        state.isLoading =true;
        return { ...state };
      });
      get().cbSendNewUserPassToserver && get().cbSendNewUserPassToserver(change);
    },
    setSended: function (): void {
      set((state) => {
        state.isChanged = true;
        state.isLoading =false;
        return { ...state };
      });
    },
  };
  return { ...state };
});
