import { create, type StateCreator } from "zustand";
import type { TLight } from "../Pages/MainPage/Components/Light/LightComponent";
import type { ILightPrgramTimer } from "../Pages/LightPage/LightPage";

interface ILightControl {
  light: TLight;
  callbacksendToserver: (val: TLight) => void; //changeValue() call this
  setCallbacksendToserver: (cb: (val: TLight) => void) => void;
  setLightvalue: (val: TLight, isCallCallback: boolean) => void; //set from server
}

const createControlLight: StateCreator<ILightControl, [], [], ILightControl> = (
  set,
  get
) => {
  const state: ILightControl = {
    light: {
      red: 0,
      green: 0,
      blue: 0,
      brightness: 0,
    },
    setLightvalue: function (val: TLight, isCallCallback: boolean): void {
      set((state) => {
        state.light = val;
        return { ...state };
      });
      if (isCallCallback) {
        get().callbacksendToserver && get().callbacksendToserver(get().light);
      }
    },
    callbacksendToserver: function (_val: TLight): void {},
    setCallbacksendToserver: function (cb: (val: TLight) => void): void {
      set((state) => {
        state.callbacksendToserver = cb;
        return { ...state };
      });
    },
  };

  return { ...state };
};

interface ILightProgram {
  programs: ILightPrgramTimer[];
  callbackSave: (program: ILightPrgramTimer[]) => void; //internal
  addProgram: () => () => void;
  deleteProgram: (id: number) => () => void;
  toggleOpend: (id: number) => () => void;
  changeTime: (time: ILightPrgramTimer) => void;
  setSaveLightProgramCallback: (
    cb: (program: ILightPrgramTimer[]) => void
  ) => void;
  saveProgram: () => void;
  setLightProgram: (program: ILightPrgramTimer[]) => void;
}

const createProgramLightTimer: StateCreator<
  ILightProgram,
  [],
  [],
  ILightProgram
> = (set, get) => {
  const state: ILightProgram = {
    programs: [],
    callbackSave: function (_program: ILightPrgramTimer[]): void {},
    addProgram: () => () => {
      set((state) => {
        const newTimerProgram: ILightPrgramTimer = {
          id: state.programs.length + 1,
          name: "name",
          hour: 0,
          min: 0,
          isOn: true,
          sun: true,
          mon: true,
          tue: true,
          wed: true,
          thu: true,
          fri: true,
          sat: true,
          isOpen: false,
        };
        if (state.programs.length < 20)
          state.programs = [...state.programs, newTimerProgram];
        return { ...state };
      });
    },
    deleteProgram: (id: number) => () => {
      set((state) => {
        state.programs = state.programs.filter((x) => x.id !== id);
        state.programs.forEach((x, i) => {
          x.id = i + 1;
        });
        return { ...state };
      });
    },
    toggleOpend: (id: number) => () => {
      set((state) => {
        state.programs = state.programs.map((x) => {
          if (x.id === id) {
            x.isOpen = !x.isOpen;
          }
          return x;
        });
        return { ...state };
      });
    },
    changeTime: (time: ILightPrgramTimer) => {
      set((state) => {
        state.programs = state.programs.map((x) =>
          x.id === time.id ? time : x
        );
        return { ...state };
      });
    },
    saveProgram: function (): void {
      get().callbackSave && get().callbackSave(get().programs);
    },
    setSaveLightProgramCallback: function (
      cb: (program: ILightPrgramTimer[]) => void
    ): void {
      set((state) => {
        state.callbackSave = cb;
        return { ...state };
      });
    },
    setLightProgram: function (program: ILightPrgramTimer[]): void {
      set((state) => {
        state.programs = program;
        return { ...state };
      });
    },
  };
  return state;
};

type TCombindLight = ILightControl & ILightProgram;

export const useLightControl = create<TCombindLight>()((...a) => {
  const state: TCombindLight = {
    ...createControlLight(...a),
    ...createProgramLightTimer(...a),
  };
  return state;
});
