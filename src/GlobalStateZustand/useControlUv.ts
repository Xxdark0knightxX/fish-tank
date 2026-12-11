import { create } from "zustand";

interface IControlUV {
  isOn: boolean;
  setIsOn: (isOn: boolean) => void;
  callback: (isOn: boolean) => void;
  setCallback: (callback: (isOn: boolean) => void) => void;
  toggleUVIsOn: () => void;
}
export const useControlUV = create<IControlUV>((set, get) => {
  const state: IControlUV = {
    isOn: false,
    setIsOn: function (isOn: boolean): void {
      set((state) => {
        state.isOn = isOn;
        return { ...state };
      });
    },
    callback: function (_isOn: boolean): void {},
    setCallback: function (callback: (isOn: boolean) => void): void {
      set((state) => {
        state.callback = callback;
        return { ...state };
      });
    },
    toggleUVIsOn: function (): void {
      get().callback && get().callback(!get().isOn);
    },
  };
  return { ...state };
});
