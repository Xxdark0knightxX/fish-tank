import { create } from "zustand";
import type { ITime } from "../Pages/SetTimePage/SetTimePage";

interface ITimeGlobal {
  time: ITime;
  callbackTime: (time: ITime) => void;
  setTimeCallBack: (b: (time: ITime) => void) => void;
  setTime: (time: ITime) => void;
  saveTime: () => void;
}
export const useTime = create<ITimeGlobal>((set, get) => {
  const state: ITimeGlobal = {
    time: {
      day: 0,
      month: 0,
      year: 0,
      hour: 0,
      min: 0,
      date: 0,
    },
    callbackTime: function (_time: ITime): void {},
    setTimeCallBack: function (b: (time: ITime) => void): void {
      set((state) => {
        state.callbackTime = b;
        return { ...state };
      });
    },
    setTime: function (time: ITime): void {
      set((state) => {
        state.time = time;
        return { ...state };
      });
    },
    saveTime: function (): void {
      get().callbackTime(get().time);
    },
  };
  return { ...state };
});
