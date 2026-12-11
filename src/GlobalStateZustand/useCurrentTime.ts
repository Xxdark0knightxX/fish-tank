import { create } from "zustand";
import type { ITime } from "../Pages/SetTimePage/SetTimePage";

export interface IDateTime extends Omit<ITime,"day"> {
  day?: string;
} 

interface ICurrentTime {
  dateTime: IDateTime;
  setDateTime: (dateTime: IDateTime) => void;
}
export const useCurrentTime = create<ICurrentTime>((set) => {
  const state: ICurrentTime = {
    dateTime: {
      day: "",
      date: 0,
      month: 0,
      year: 0,
      hour: 0,
      min: 0,
    },
    setDateTime: function (dateTime: IDateTime): void {
      set((state) => {
        state.dateTime = dateTime;
        return { ...state };
      });
    },
  };
  return { ...state };
});
