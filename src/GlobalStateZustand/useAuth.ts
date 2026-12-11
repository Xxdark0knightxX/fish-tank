import { create } from "zustand";
//import type { IRespond } from "../Models/IRespond";
import { useAlertStore } from "./useAlert";
import type { TAlert } from "../ShareComponent/Alert/Alert";

export type TUser = {
  id: string;
  userName: string;
  password: string;
  role: string;
  socketId: number;
};

interface IAuthStore {
  user: TUser | null;
  isLoading: boolean;
  loginAsync: (
    userName: string,
    password: string,
    onSuccess: () => void
  ) => Promise<void>;
  logout: () => void;
  setSocketId: (socketId: number) => void;
}

export const useAuth = create<IAuthStore>((set) => {
  const state: IAuthStore = {
    user: null,
    isLoading: false,
    loginAsync: async (
      userName: string,
      password: string,
      onSuccess: () => void
    ) => {
      let isSuccess = false;
      set((state) => {
        state.isLoading = true;
        return { ...state };
      });
      const __data={ userName, password };
      console.log(__data)
      /*
      try {
        const res = await fetch(``, {
          method: "post",
          body: JSON.stringify({ userName, password }),
          headers: { "Content-Type": "application/json" },
        });

        const data: IRespond<TUser> = await res.json();
        set((state) => {
          state.isLoading = false;
          if (data.isSuccess) {
            state.user = data.data;
            state.alert = { msg: "ยินดีต้อนรับ", isShow: true };
            isSuccess = true;
          } else {
            state.alert = { msg: "กรุณาลองอีกครั้ง", isShow: true };
          }
          return { ...state };
        });
      } catch (ex) {
        console.warn(ex);
      }*/
      const alert: TAlert = {
        isshow: true,
        title: "ยินดีต้อนรับ",
        msg: "",
        icon: "question",
        isShowOkBtn: true,
        isShowDenieBtn: false,
        isShowCancleBtn: false,
        isUseTimer: false,
      };
      useAlertStore().setCallBack(() => {});
      useAlertStore().setAlert(alert);
      set((state) => {
        state.isLoading = false;
        return { ...state };
      });

      if (isSuccess) {
        onSuccess && onSuccess();
      }
    },
    logout: () => {
      set((state) => {
        state.user = null;
        return { ...state };
      });
    },
    setSocketId: function (socketId: number): void {
      set((state) => {
        state.user?.socketId ?? socketId;
        return { ...state };
      });
    },
  };
  return { ...state };
});
