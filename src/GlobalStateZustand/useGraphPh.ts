import { create } from "zustand";
import type { TGraphPh } from "../Pages/MainPage/Components/Graph/GraphPh/GraphPhComponent";

interface IGraphPh {
  graphPhsCurrent: TGraphPh[];
  graphPhsToday: TGraphPh[];
  showType: "current" | "today";
  setGraphPh: (temps: TGraphPh[]) => void;
  updateGraphPh: (temps: TGraphPh) => void;
  setGraphPhToday: (graphTempsToday: string) => void;
  callbackGraphPhToday: () => void;
  setCallbackGraphPhToday: (callbackGraphTempsToday: () => void) => void;
  showGraphPhType: (type: "current" | "today") => void;
}

export const useGraphPh = create<IGraphPh>((set, get) => {
  const state: IGraphPh = {
    graphPhsCurrent: [],
    graphPhsToday: [],
    showType: "current",
    setGraphPh: function (temps: TGraphPh[]): void {
      set((state) => {
        state.graphPhsCurrent = temps;
        return { ...state };
      });
    },
    updateGraphPh: function (temps: TGraphPh): void {
      set((state) => {
        state.graphPhsCurrent = [...state.graphPhsCurrent, temps];
        state.graphPhsCurrent = state.graphPhsCurrent.slice(
          state.graphPhsCurrent.length > 60 ? 1 : 0,
          state.graphPhsCurrent.length
        );
        return { ...state };
      });
    },
    setGraphPhToday: function (graphTempsToday: string): void {
      const phs: TGraphPh[] = graphTempsToday.split("\n").map((x) => {
        try {
          const data = x.split(":");
          const graph: TGraphPh = {
            time: data[0],
            ph: Number(data[1]),
          };
          return graph;
        } catch (ex) {
          return {
            time: "",
            ph: 0,
          };
        }
      });

      set((state) => {
        state.graphPhsToday = phs;
        return { ...state };
      });
    },
    callbackGraphPhToday: function (): void {},
    setCallbackGraphPhToday: function (
      callbackGraphTempsToday: () => void
    ): void {
      set((state) => {
        state.callbackGraphPhToday = callbackGraphTempsToday;
        return { ...state };
      });
    },
    showGraphPhType: function (type: "current" | "today"): void {
      set((state) => {
        state.showType = type;
        if (type == "today") {
          get().callbackGraphPhToday();
        }
        return { ...state };
      });
    },
  };
  return { ...state };
});
