import { create } from "zustand";

interface IWaterPump {
  isChangingWater: boolean;
  pumpWaterInIsOn: boolean;
  pumpWaterOutIsOn: boolean;
  callbackPumpIn: (isOn: boolean) => void;
  setCallbackPumpIn: (callbackPumpIn: (isOn: boolean) => void) => void;

  callbackPumpOut: (isOn: boolean) => void;
  setCallbackPumpOut: (callbackPumpOut: (isOn: boolean) => void) => void;

  callbackChangingWater: (isOn: boolean) => void;
  setCallbackChangingWater: (
    callbackChangingWater: (isOn: boolean) => void
  ) => void;

  setPumpWaterIn: (isOn: boolean) => void;
  setPumpWaterOut: (isOn: boolean) => void;
  setPumpWaterChanging: (isOn: boolean) => void;

  toggleWaterIn: () => void;
  toggleWaterOut: () => void;
  toggleChangingWater: () => void;
}

export const useWaterPump = create<IWaterPump>((set, get) => {
  const state: IWaterPump = {
    isChangingWater: false,
    pumpWaterInIsOn: false,
    pumpWaterOutIsOn: false,
    callbackPumpIn: function (_isOn: boolean): void {},
    setCallbackPumpIn: function (
      callbackPumpIn: (isOn: boolean) => void
    ): void {
      set((state) => {
        state.callbackPumpIn = callbackPumpIn;
        return { ...state };
      });
    },
    callbackPumpOut: function (_isOn: boolean): void {},
    setCallbackPumpOut: function (
      callbackPumpOut: (isOn: boolean) => void
    ): void {
      set((state) => {
        state.callbackPumpOut = callbackPumpOut;
        return { ...state };
      });
    },
    setPumpWaterIn: function (isOn: boolean): void {
      set((state) => {
        state.pumpWaterInIsOn = isOn;
        return { ...state };
      });
    },
    setPumpWaterOut: function (isOn: boolean): void {
      set((state) => {
        state.pumpWaterOutIsOn = isOn;
        return { ...state };
      });
    },
    toggleWaterIn: function (): void {
      get().callbackPumpIn && get().callbackPumpIn(!get().pumpWaterInIsOn);
    },
    toggleWaterOut: function (): void {
      get().callbackPumpOut && get().callbackPumpOut(!get().pumpWaterOutIsOn);
    },
    callbackChangingWater: function (_isOn: boolean): void {},
    setCallbackChangingWater: function (
      callbackChangingWater: (isOn: boolean) => void
    ): void {
      set((state) => {
        state.callbackChangingWater = callbackChangingWater;
        return { ...state };
      });
    },
    setPumpWaterChanging: function (isOn: boolean): void {
      set((state) => {
        state.isChangingWater = isOn;
        return { ...state };
      });
    },
    toggleChangingWater: function (): void {
      get().callbackChangingWater &&
        get().callbackChangingWater(!get().isChangingWater);
    },
  };
  return { ...state };
});
