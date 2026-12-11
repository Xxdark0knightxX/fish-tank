import { create } from "zustand";
import type { IFeedProgram } from "../Pages/FeedProgramPage/FeedProgramPage";

interface IFeedProgramStore {
  programs: IFeedProgram[];
  setFeedPrgrams: (programs: IFeedProgram[]) => void;
  callback: (programs: IFeedProgram[]) => void;
  setFeedPrgramCallback: (cb: (programs: IFeedProgram[]) => void) => void;
  savePrograms: () => void;
  addProgram: () => void;
  deleteProgram: (id: number) => () => void;
  changeFeedRound: (
    id: number
  ) => (e: React.ChangeEvent<HTMLSelectElement>) => void;
  changeTime: (newTime: IFeedProgram) => void;
}

export const useFeedProgram = create<IFeedProgramStore>((set, get) => {
  const state: IFeedProgramStore = {
    programs: [],
    callback: function (_programs: IFeedProgram[]): void {},
    setFeedPrgramCallback: function (
      cb: (programs: IFeedProgram[]) => void
    ): void {
      set((state) => {
        state.callback = cb;
        return { ...state };
      });
    },
    savePrograms: function (): void {
      get().callback(get().programs);
    },
    deleteProgram: (id: number) => () => {
      set((state) => {
        state.programs = state.programs.filter((x) => x.id != id);
        state.programs.forEach((x, i) => {
          x.id = i + 1;
        });
        return { ...state };
      });
    },
    changeFeedRound:
      (id: number) => (e: React.ChangeEvent<HTMLSelectElement>) => {
        set((state) => {
          state.programs = state.programs.map((x) => {
            if (x.id == id) {
              x.feedRound = Number(e.target.value);
            }
            return x;
          });
          return { ...state };
        });
      },
    changeTime: function (newTime: IFeedProgram): void {
      set((state) => {
        state.programs = state.programs.map((x) => {
          if (x.id == newTime.id) {
            return newTime;
          }
          return x;
        });
        return { ...state };
      });
    },
    addProgram: function (): void {
      set((state) => {
        const newTimerProgram: IFeedProgram = {
          id: get().programs.length + 1,
          name: "new name",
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
          feedRound: 0,
        };
        if (get().programs.length < 20)
          state.programs = [...state.programs, newTimerProgram];
        return { ...state };
      });
    },
    setFeedPrgrams: function (programs: IFeedProgram[]): void {
      set((state) => {
        state.programs = programs;
        return { ...state };
      });
    },
  };
  return { ...state };
});
