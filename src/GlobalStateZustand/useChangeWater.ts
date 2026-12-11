import { create } from "zustand";
import type { IChangeWater } from "../Pages/ChangeWaterPage/ChangeWaterPage";

interface IChangeWaterStore {
  changeWater: IChangeWater;
  callback: (changeWater: IChangeWater) => void;
  setCallbackChangeWater: (cb: (changeWater: IChangeWater) => void) => void;
  changeOnOff: () => void;
  changeDate: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  changeWaterSpeed: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setChangeWater: (changeWater: IChangeWater) => void;
}

export const useChangeWaterStore = create<IChangeWaterStore>((set, get) => {
  const state: IChangeWaterStore = {
    changeWater: {
      isOn: false,
      everyDate: 0,
      speed: 0,
    },
    callback: function (_changeWater: IChangeWater): void {},
    setCallbackChangeWater: function (
      cb: (changeWater: IChangeWater) => void
    ): void {
      set((state) => {
        state.callback = cb;
        return { ...state };
      });
    },
    changeOnOff: function (): void {
      set((state) => {
        state.changeWater.isOn = !state.changeWater.isOn;
        return { ...state };
      });
      get().callback(get().changeWater);
    },
    changeDate: function (e: React.ChangeEvent<HTMLSelectElement>): void {
      set((state) => {
        state.changeWater.everyDate = Number(e.target.value);
        return { ...state };
      });
      get().callback(get().changeWater);
    },
    changeWaterSpeed: function (e: React.ChangeEvent<HTMLInputElement>): void {
      set((state) => {
        state.changeWater.speed = Number(e.target.value);
        return { ...state };
      });
      get().callback(get().changeWater);
    },
    setChangeWater: function (changeWater: IChangeWater): void {
      set((state) => {
        state.changeWater = changeWater;
        return { ...state };
      });
    },
  };

  return { ...state };
});
