import { create } from "zustand";
import type { ITemp, TFishType } from "../Pages/TempPage/TempPage";

interface IControlTemp {
  temp: ITemp;
  callback: (temp: ITemp) => void;
  setTemp:(temp: ITemp)=>void;
  setCallTempBack: (cb: (temp: ITemp) => void) => void;
  selectFishType: (type: TFishType) => void;
  changeTemp: (day: number) => void;
  turnState: () => void;
  turnPicking: () => void;
}

export const useControlTemp = create<IControlTemp>((set, get) => {
  const state: IControlTemp = {
      temp: {
          isOn: false,
          isPicking: false,
          pickingTempValue: 27,
      },
      selectFishType: function (type: TFishType): void {
          set((state) => {
              state.temp.chooseByType = type;
              return { ...state };
          });
          get().callback(get().temp);
      },
      changeTemp: function (day: number): void {
          set((state) => {
              state.temp.pickingTempValue = day;
              return { ...state };
          });
          get().callback(get().temp);
      },
      turnState: function (): void {
          set((state) => {
              state.temp.isOn = !state.temp.isOn;
              return { ...state };
          });
          get().callback(get().temp);
      },
      turnPicking: function (): void {
          set((state) => {
              state.temp.isPicking = !state.temp.isPicking;
              return { ...state };
          });
          get().callback(get().temp);
      },
      callback: function (_temp: ITemp): void { },
      setCallTempBack: function (cb: (temp: ITemp) => void): void {
          set((state) => {
              state.callback = cb;
              return { ...state };
          });
      },
      setTemp: function (temp: ITemp): void {
          set((state) => {
              state.temp = temp;
              return { ...state };
          });
      },
  };
  return { ...state };
});
