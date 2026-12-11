/**แจ้งเตือนpopupให้ผู้ใช้งานทราบ */

import { create } from "zustand";
import type { Noti } from "../ShareComponent/NavSide/NavSide";

interface INotification {
  notis: Noti[];
  setNotification: (notis: Noti[]) => void;

  cbNotiChange: (notis: Noti[]) => void /**del and del all**/;
  setCallbackNoficationChange: (cbNotiChange: (notis: Noti[]) => void) => void;

  deleleteNotification: (
    date: string
  ) => () => void /**del and call cbNotiChange */;
  clearNotification: () => void /**del and call cbNotiChange */;
  /**add noti */
  cbShowNewNotification: (notis: Noti) => void;
  setCallbackShowNewNotification: (
    cbShowNewNotification: (notis: Noti) => void
  ) => void;
  addNewNotification: (notis: Noti) => void /**show alert */;
}

export const useNotification = create<INotification>((set, get) => {
  const state: INotification = {
    notis: [],
    setNotification: function (notis: Noti[]): void {
      set((state) => {
        state.notis = notis;
        return { ...state };
      });
    },
    cbNotiChange: function (_notis: Noti[]): void /**del and del all**/ {},
    setCallbackNoficationChange: function (
      cbNotiChange: (notis: Noti[]) => void
    ): void {
      set((state) => {
        state.cbNotiChange = cbNotiChange;
        return { ...state };
      });
    },
    deleleteNotification:
      (date: string) => () =>  {/**del and call cbNotiChange */
        set((state) => {
          state.notis = [...state.notis.filter((x) => x.dateTime != date)];
          return { ...state };
        });
        get().cbNotiChange && get().cbNotiChange(get().notis);
      },
    clearNotification: function (): void /**del and call cbNotiChange */ {
      set((state) => {
        state.notis = [];
        return { ...state };
      });
      get().cbNotiChange && get().cbNotiChange(get().notis);
    },
    cbShowNewNotification: function (_notis: Noti): void {},
    setCallbackShowNewNotification: function (
      cbShowNewNotification: (notis: Noti) => void
    ): void {
      set((state) => {
        state.cbShowNewNotification = cbShowNewNotification;
        return { ...state };
      });
    },
    addNewNotification: function (notis: Noti): void /**show alert */ {
      set((state) => {
        state.notis = [notis, ...state.notis];
        return { ...state };
      });
      get().cbShowNewNotification && get().cbShowNewNotification(notis);
    },
  };

  return { ...state };
});
