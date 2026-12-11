import { create } from "zustand";
import type { TGraphTemp } from "../Pages/MainPage/Components/Graph/GraphTemp/GraphTempComponent";

interface IGraphTemp {
  graphTempsCurrent: TGraphTemp[];
  graphTempsToday: TGraphTemp[];
  showType: "current" | "today";
  setGraphTemp: (temps: TGraphTemp[]) => void;
  updateGraph: (temps: TGraphTemp) => void;
  setGraphTempsToday: (graphTempsToday: string) => void;
  callbackGraphTempsToday: () => void;
  setCallbackGraphTempsToday: (callbackGraphTempsToday: () => void) => void;
  showGraphTempsType: (type: "current" | "today") => void;
}

export const useGraphTemp = create<IGraphTemp>((set, get) => {
  const state: IGraphTemp = {
    graphTempsCurrent: [],
    graphTempsToday: [],
    showType: "current",
    setGraphTemp: function (temps: TGraphTemp[]): void {
      set((state) => {
        state.graphTempsCurrent = temps;
        return { ...state };
      });
    },
    updateGraph: function (temps: TGraphTemp): void {
      set((state) => {
        state.graphTempsCurrent = [...state.graphTempsCurrent, temps];
        /**24time = 2.5minit */
        state.graphTempsCurrent = state.graphTempsCurrent.slice(
          state.graphTempsCurrent.length > 60 ? 1 : 0,
          state.graphTempsCurrent.length
        );
        return { ...state };
      });
    },
    callbackGraphTempsToday: function (): void {},
    setCallbackGraphTempsToday: function (
      callbackGraphTempsToday: () => void
    ): void {
      set((state) => {
        state.callbackGraphTempsToday = callbackGraphTempsToday;
        return { ...state };
      });
    },
    showGraphTempsType: function (type: "current" | "today"): void {
      get().callbackGraphTempsToday();
      set((state) => {
        state.showType = type;
        if (type == "today") {
          get().callbackGraphTempsToday();
        }
        return { ...state };
      });
    },
    setGraphTempsToday: function (graphTempsToday: string): void {
      set((state) => {
        const temps: TGraphTemp[] = graphTempsToday.split("\n").map((x) => {
          try {
            const data = x.split(":");
            const graph: TGraphTemp = {
              time: data[0],
              temp: Number(data[1]),
            };
            return graph;
          } catch (ex) {
            return {
              time: "",
              temp: 0,
            };
          }
        });

        state.graphTempsToday = temps;
        return { ...state };
      });
    },
  };
  return { ...state };
});
