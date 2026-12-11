import { create } from "zustand";
import type { TDueDateClean, TFilter } from "../Pages/FilterPage/FilterPage";

interface useFilterControl {
  filter: TFilter;
  cleanDate: TDueDateClean;
  setFilter: (filter: TFilter) => void;
  setFilterByServer: (filter: TFilter) => void;
  callback: (filter: TFilter, isClearn: boolean) => void;
  setCallbackFilter: (cb: (filter: TFilter, isClearn: boolean) => void) => void;
  setCleaned: () => void;
  setDueCleanDate: (cleanDate: TDueDateClean) => void;
}

export const useFilterControl = create<useFilterControl>((set, get) => {
  const state: useFilterControl = {
    filter: {
      isOn: false,
      everyDate: 30,
      speed: 0.5,
      dayLeft: 0,
    },
    cleanDate: {
      date: 0,
      month: 0,
      year: 0,
    },
    setFilter: function (filter: TFilter): void {
      set((state) => {
        state.filter = filter;
        return { ...state };
      });
      get().callback(get().filter, false);
    },
    setFilterByServer: function (filter: TFilter): void {
      set((state) => {
        state.filter = filter;
        return { ...state };
      });
    },
    callback: function (_filter: TFilter): void {},
    setCallbackFilter: function (
      cb: (filter: TFilter, isClearn: boolean) => void
    ): void {
      set((state) => {
        state.callback = cb;
        return { ...state };
      });
    },
    setCleaned: function (): void {
      get().callback(get().filter, true);
    },
    setDueCleanDate: function (cleanDate: TDueDateClean): void {
      set((state) => {
        state.cleanDate = cleanDate;
        return { ...state };
      });
    },
  };
  return { ...state };
});
