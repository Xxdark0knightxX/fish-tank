import { create } from "zustand";
/**param  feedCount/totalCount*/
export type TFeedFood = {
  isFeeding: boolean;
  feedCount: number;
  totalCount: number;
};

interface IFeedFoodControl {
  feed: TFeedFood;
  setFeedFood: (feed: TFeedFood) => void;
  callback: (feedTurn: number) => void;
  setCallback: (cb: (feedTurn: number) => void) => void;
  clickFeed: (turn: number) =>()=> void;
}

export const useFeedFoodControl = create<IFeedFoodControl>((set, get) => {
  const state: IFeedFoodControl = {
    feed: {
      isFeeding: false,
      feedCount: 0,
      totalCount: 0,
    },
    setFeedFood: function (feed: TFeedFood): void {
      set((state) => {
        state.feed = feed;
        return { ...state };
      });
    },
    callback: function (_feedTurn: number): void {},
    setCallback: function (cb: (feedTurn: number) => void): void {
      set((state) => {
        state.callback = cb;
        return { ...state };
      });
    },
    clickFeed:  (turn: number)=>()=> {
      get().callback && get().callback(turn);
    },
  };
  return { ...state };
});
