import { create } from "zustand";
import type { TAlert, TAlertType } from "../ShareComponent/Alert/Alert";

interface IAlertStore {
  alert: TAlert;
  callback:( (type: TAlertType) => void | null);
  setCallBack: (cb: ((type: TAlertType) => void) ) => void;
  setAlert: (alert: TAlert) => void;
  callCallbackOnClick: (type: TAlertType) => () => void;
}

export const useAlertStore = create<IAlertStore>((set, get) => {
  const state: IAlertStore = {
    alert: {
      isshow: false,
      title: "",
      msg: "",
      icon: "warn",
      isShowOkBtn: false,
      okBtnContent: undefined,
      isShowDenieBtn: false,
      denieBtnContent: undefined,
      isShowCancleBtn: false,
      cancleBtnContent: undefined,
      timer: undefined,
      isUseTimer: false,
    },
    callback: function (_type: TAlertType): void {},
    setCallBack: function (cb:(type: TAlertType )=> void | null ): void {
      set((state) => {
        state.callback = cb;
        return { ...state };
      });
    },
    setAlert: function (alert: TAlert): void {
      set((state) => {
        state.alert = alert;
        return { ...state };
      });
    },
    callCallbackOnClick: (type: TAlertType) => () => {
      set((state) => {
        state.alert.isshow = false;
        return { ...state };
      });
      get().callback && get().callback(type);
    },
  };
  return { ...state };
});
