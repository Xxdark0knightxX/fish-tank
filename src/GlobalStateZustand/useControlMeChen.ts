import { create } from "zustand";

interface IControlMachine {
  isWorking: boolean;
  callback: (isOn: boolean) => void;
  setControlMachineCallback: (callback: (isOn: boolean) => void) => void;
  setWorking: (isOn: boolean) => void;
  setToggleWorking: () => void;
}
export const useControlMechin = create<IControlMachine>((set, get) => {
  const state: IControlMachine = {
    isWorking: false,
    callback: (_isOn: boolean) => {},
    /**set by server */
    setWorking: function (isOn: boolean): void {
      set((state) => {
        state.isWorking = isOn;
        return { ...state };
      });
    },
    setControlMachineCallback: function (
      callback: (isOn: boolean) => void
    ): void {
      set((state) => {
        state.callback = callback;
        return { ...state };
      });
    },
    setToggleWorking: function (): void {
      get().callback && get().callback(!get().isWorking);
    },
  };
  return { ...state };
});
