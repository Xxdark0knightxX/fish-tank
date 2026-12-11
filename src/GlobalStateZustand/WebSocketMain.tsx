import React, { useEffect } from "react";
import useWebSocket from "../Hooks/useWebSocket";
import { useLightControl } from "./useLinghtControl";
import type { ILightPrgramTimer } from "../Pages/LightPage/LightPage";
import { useControlTemp } from "./useControlTemp";
import type { ITemp } from "../Pages/TempPage/TempPage";
import { useTime } from "./useTime";
import type { ITime } from "../Pages/SetTimePage/SetTimePage";
import { useFilterControl } from "./useFilter";
import type { TDueDateClean, TFilter } from "../Pages/FilterPage/FilterPage";
import { useFeedProgram } from "./useFeedProgram";
import type { IFeedProgram } from "../Pages/FeedProgramPage/FeedProgramPage";
import { useChangeWaterStore } from "./useChangeWater";
import type { IChangeWater } from "../Pages/ChangeWaterPage/ChangeWaterPage";
import { useGraphTemp } from "./useGraphTemp";
import type { TGraphTemp } from "../Pages/MainPage/Components/Graph/GraphTemp/GraphTempComponent";
import { useControlMechin } from "./useControlMeChen";
import { useWaterPump } from "./useWaterPump";
import { useCurrentTime, type IDateTime } from "./useCurrentTime";
import { useControlUV } from "./useControlUv";
import { useFeedFoodControl, type TFeedFood } from "./useFeedFoodControl";
import type { TLight } from "../Pages/MainPage/Components/Light/LightComponent";
import { AddDays } from "../ShareFunction/CalcualteTime";
import { useWifiStore, type TConnectReq } from "./useWifi";
import type {
  TConnected,
  WifiMachine,
} from "../Pages/ConnectInternetPage/ConnectInternetPage";
import { useMechinName } from "./useMechinName";
import { useIServerWifi } from "./useServerWifi";
import { useChangePassword } from "./useChangePassword";
import type { TChangePass } from "../Pages/ChangePasswordPage/ChangePasswordPage";
import { useNotification } from "./useNotification";
import type { Noti } from "../ShareComponent/NavSide/NavSide";
import type { TGraphPh } from "../Pages/MainPage/Components/Graph/GraphPh/GraphPhComponent";
import { useGraphPh } from "./useGraphPh";

type Props = {
  children: React.ReactNode;
};

export default function WebSocketMain({ children }: Props) {
  const setCallbacksendToserver = useLightControl(
    (x) => x.setCallbacksendToserver
  );
  const setLightvalue = useLightControl((x) => x.setLightvalue);
  const setSaveLightProgramCallback = useLightControl(
    (x) => x.setSaveLightProgramCallback
  );
  const setLightProgram = useLightControl((x) => x.setLightProgram);

  const setCallTempBack = useControlTemp((x) => x.setCallTempBack);
  const setControlTemp = useControlTemp((x) => x.setTemp);

  const setTimeCallBack = useTime((x) => x.setTimeCallBack);
  const setTime = useTime((x) => x.setTime);

  const setCallbackFilter = useFilterControl((x) => x.setCallbackFilter);
  const setFilterByServer = useFilterControl((x) => x.setFilterByServer);
  const setDueCleanDate = useFilterControl((x) => x.setDueCleanDate);

  const setFeedPrgramCallback = useFeedProgram((x) => x.setFeedPrgramCallback);
  const setFeedPrgrams = useFeedProgram((x) => x.setFeedPrgrams);

  const setCallbackChangeWater = useChangeWaterStore(
    (x) => x.setCallbackChangeWater
  );
  const setChangeWater = useChangeWaterStore((x) => x.setChangeWater);

  const updateGraphTemp = useGraphTemp((x) => x.updateGraph);
  const setCallbackGraphTempsToday = useGraphTemp(
    (x) => x.setCallbackGraphTempsToday
  );
  const setGraphTempsToday = useGraphTemp((x) => x.setGraphTempsToday);

  const setControlMachineCallback = useControlMechin(
    (x) => x.setControlMachineCallback
  );
  const setControlMachineWorking = useControlMechin((x) => x.setWorking);

  const setCallbackPumpIn = useWaterPump((x) => x.setCallbackPumpIn);
  const setPumpWaterIn = useWaterPump((x) => x.setPumpWaterIn);
  const setCallbackPumpOut = useWaterPump((x) => x.setCallbackPumpOut);
  const setPumpWaterOut = useWaterPump((x) => x.setPumpWaterOut);

  const updateGraphPh = useGraphPh((x) => x.updateGraphPh);
  const setCallbackGraphPhToday = useGraphPh((x) => x.setCallbackGraphPhToday);
  const setGraphPhToday = useGraphPh((x) => x.setGraphPhToday);

  const setCallbackChangingWater = useWaterPump(
    (x) => x.setCallbackChangingWater
  );
  const setPumpWaterChanging = useWaterPump((x) => x.setPumpWaterChanging);

  const setDateTime = useCurrentTime((x) => x.setDateTime);

  const setCallbackUV = useControlUV((x) => x.setCallback);
  const setIsOnUV = useControlUV((x) => x.setIsOn);

  const setCallbackFeedFood = useFeedFoodControl((x) => x.setCallback);
  const setFeedFood = useFeedFoodControl((x) => x.setFeedFood);

  const setLoadConnectedWifiCB = useWifiStore((x) => x.setLoadConnectedWifiCB);
  const setLoadConnected = useWifiStore((x) => x.setLoadConnected);

  const setCallbackClickConnectWifi = useWifiStore(
    (x) => x.setCallbackClickConnectWifi
  );
  const setConnectWifi = useWifiStore((x) => x.setConnectWifi);

  const setCallbackSendName = useMechinName((x) => x.setCallbackSendName);
  const setMechinName = useMechinName((x) => x.setName);

  const setCallbackSendNewWifiName = useIServerWifi(
    (x) => x.setCallbackSendNewWifiName
  );
  const setServerWifi = useIServerWifi((x) => x.setServerWifi);

  const setCallbackSendNewUserPassToserver = useChangePassword(
    (x) => x.setCallbackSendNewUserPassToserver
  );
  const setNewUserPassSended = useChangePassword((x) => x.setSended);

  const setNotification = useNotification((x) => x.setNotification);
  const setCallbackNoficationChange = useNotification(
    (x) => x.setCallbackNoficationChange
  );
  const addNewNotification = useNotification((x) => x.addNewNotification);

  const { on, off, sendMessage, isConnected } = useWebSocket();
  //init load
  const loadInit = () => {
    if (isConnected) sendMessage("init", JSON.stringify({}));
  };
  useEffect(loadInit, [isConnected]);
  /**init update main */
  const initRealTimeupdate = () => {
    on(
      "realTimeUpdate",
      (
        UvIsOn: boolean,
        pumpInIsOn: boolean,
        pumpOutIsOn: boolean,
        pumpIsChangeingWater: boolean,
        temps: TGraphTemp,
        datetime: IDateTime,
        feedFood: TFeedFood,
        phs: TGraphPh
      ) => {
        setDateTime(datetime);
        updateGraphTemp(temps);
        setIsOnUV(UvIsOn);
        setPumpWaterIn(pumpInIsOn);
        setPumpWaterOut(pumpOutIsOn);
        setPumpWaterChanging(pumpIsChangeingWater);
        setFeedFood(feedFood);
        updateGraphPh(phs);
      }
    );
    return () => {
      off("realTimeUpdate");
    };
  };
  useEffect(initRealTimeupdate, []);

  const initViewGraphPhToday = () => {
    const send = () => {
      sendMessage("viewPHToday", "");
    };

    setCallbackGraphPhToday(send);

    on("viewPHToday", (todayTemp: string) => {
      setGraphPhToday(todayTemp);
    });

    return () => {
      off("viewPHToday");
    };
  };
  useEffect(initViewGraphPhToday, []);

  const initViewGraphTempToday = () => {
    const send = () => {
      sendMessage("viewTempToday", "");
    };

    setCallbackGraphTempsToday(send);

    on("viewTempToday", (todayTemp: string) => {
      setGraphTempsToday(todayTemp);
    });

    return () => {
      off("viewTempToday");
    };
  };
  useEffect(initViewGraphTempToday, []);

  const initNotification = () => {
    const sendNotiChange = (notis: Noti[]) => {
      let saveData = JSON.stringify(notis).replace("[", "").replace("]", "");
      saveData = saveData.length > 0 ? saveData + "," : "";
      sendMessage("setNotification", saveData);
    };

    setCallbackNoficationChange(sendNotiChange);

    on("initNoti", (notis?: Noti[]) => {
      if (notis) setNotification(notis);
    });

    on("newNoti", (notis: Noti) => {
      addNewNotification(notis);
    });

    return () => {
      off("initNoti");
      off("newNoti");
    };
  };
  useEffect(initNotification, []);

  const initWifiServer = () => {
    const sendWifiName = (wifiServer: WifiMachine) => {
      sendMessage("wifiServer", JSON.stringify(wifiServer));
    };
    setCallbackSendNewWifiName(sendWifiName);

    on("wifiServer", (wifiServer: WifiMachine) => {
      setServerWifi(wifiServer, true);
    });

    return () => {
      off("wifiServer");
    };
  };
  useEffect(initWifiServer, []);

  const initChangeUserPass = () => {
    const sendNewUserPass = (change: TChangePass) => {
      sendMessage("changeUserPass", JSON.stringify(change));
    };
    setCallbackSendNewUserPassToserver(sendNewUserPass);
    on("changeUserPass", () => {
      setNewUserPassSended();
    });
    return () => {
      off("changeUserPass");
    };
  };
  useEffect(initChangeUserPass, []);

  const initMechineName = () => {
    const sendName = (setNewName: string) => {
      sendMessage("mechineName", setNewName);
    };
    setCallbackSendName(sendName);

    on("mechineName", (setNewName: string) => {
      setMechinName(setNewName, true);
    });

    return () => {
      off("mechineName");
    };
  };
  useEffect(initMechineName, []);

  const initPump = () => {
    const callbackPumpWaterIn = (isOn: boolean) => {
      sendMessage("pumpWaterIn", JSON.stringify(isOn));
    };
    const callbackPumpWaterOut = (isOn: boolean) => {
      sendMessage("pumpWaterOut", JSON.stringify(isOn));
    };
    const callbackChnageWater = (isOn: boolean) => {
      sendMessage("changeWater", JSON.stringify(isOn));
    };
    setCallbackPumpIn(callbackPumpWaterIn);
    setCallbackPumpOut(callbackPumpWaterOut);
    setCallbackChangingWater(callbackChnageWater);

    on("pumpWaterIn", (isOn: boolean) => {
      setPumpWaterIn(isOn);
    });
    on("pumpWaterOut", (isOn: boolean) => {
      setPumpWaterOut(isOn);
    });
    on("changeWater", (isOn: boolean) => {
      setPumpWaterChanging(isOn);
    });
    return () => {
      off("pumpWaterIn");
      off("pumpWaterOut");
      off("changeWater");
    };
  };
  useEffect(initPump, []);

  const initWifi = () => {
    const loadWifi = () => {
      sendMessage("loadWifi", JSON.stringify(""));
    };
    const connectWifi = (newCon: TConnectReq) => {
      sendMessage("connectWifi", JSON.stringify(newCon));
    };
    setLoadConnectedWifiCB(loadWifi);
    setCallbackClickConnectWifi(connectWifi);

    on("loadWifi", (connexted: TConnected) => {
      console.log(connexted);
      setLoadConnected(connexted);
    });
    on(
      "connectWifi",
      (data: { isConnected: boolean; conected: TConnected }) => {
        setConnectWifi(data);
      }
    );

    return () => {
      off("loadWifi");
      off("connectWifi");
    };
  };
  useEffect(initWifi, []);

  const initfeedFood = () => {
    const feedFood = (turn: number) => {
      sendMessage("feedFood", turn + "");
    };
    setCallbackFeedFood(feedFood);
  };
  useEffect(initfeedFood, []);

  const initUvOnOff = () => {
    const sendDataOnOff = (isOn: boolean) => {
      sendMessage("setUv", JSON.stringify(isOn));
    };
    setCallbackUV(sendDataOnOff);

    on("setUv", (isOn: boolean) => {
      console.log(isOn);
      setIsOnUV(isOn);
    });
    return () => {
      off("setUv");
    };
  };
  useEffect(initUvOnOff, []);

  const initOnOffMachine = () => {
    const callbackClickToggle = (isOn: boolean) => {
      sendMessage("toggleMachine", JSON.stringify(isOn));
    };
    setControlMachineCallback(callbackClickToggle);
    on("toggleMachine", (isOn: boolean) => {
      setControlMachineWorking(isOn);
    });
    return () => {
      off("toggleMachine");
    };
  };

  useEffect(initOnOffMachine, []);

  const initChangeWater = () => {
    const chnageWaterCallback = (changeWater: IChangeWater) => {
      console.log(changeWater);
      sendMessage("setChangeWaterDate", JSON.stringify(changeWater));
    };

    setCallbackChangeWater(chnageWaterCallback);

    on("setChangeWaterDate", (changeWater: IChangeWater) => {
      setChangeWater(changeWater);
    });

    return () => {
      off("setChangeWaterDate");
    };
  };
  useEffect(initChangeWater, []);

  const initFeedProgram = () => {
    const saveFeedProgram = (programs: IFeedProgram[]) => {
      console.log(programs);
      sendMessage("feedProgram", JSON.stringify(programs));
    };

    setFeedPrgramCallback(saveFeedProgram);

    on("feedProgram", (programs: IFeedProgram[]) => {
      setFeedPrgrams(programs);
    });

    return () => {
      off("feedProgram");
    };
  };
  useEffect(initFeedProgram, []);

  const filterChange = () => {
    const saveFilter = (filter: TFilter, isClean: boolean) => {
      console.log(filter, isClean);
      if (isClean) {
        const toDay = new Date(Date.now());
        const nextCleanDate = AddDays(toDay, filter.everyDate);
        const nextObj: TDueDateClean = {
          date: nextCleanDate.getDate(),
          month: nextCleanDate.getMonth() + 1,
          year: nextCleanDate.getFullYear(),
        };
        sendMessage("cleanedFilter", JSON.stringify(nextObj));
      } else {
        sendMessage("filterChange", JSON.stringify(filter));
      }
    };

    setCallbackFilter(saveFilter);

    on("cleanedFilter", (cleanDate: TDueDateClean) => {
      setDueCleanDate(cleanDate);
    });

    on("filterChange", (filter: TFilter) => {
      setFilterByServer(filter);
    });
    return () => {
      off("cleanedFilter");
      off("filterChange");
    };
  };
  useEffect(filterChange, []);

  const TimeChange = () => {
    const saveTime = (time: ITime) => {
      console.log(time);
      sendMessage("timeChange", JSON.stringify(time));
    };

    setTimeCallBack(saveTime);

    on("timeChange", (time: ITime) => {
      setTime(time);
    });

    return () => {
      off("timeChange");
    };
  };
  useEffect(TimeChange, []);

  const tempInit = () => {
    const tempCallback = (_temp: ITemp) => {
      console.log(_temp);
      sendMessage("tempControl", JSON.stringify(_temp));
    };

    setCallTempBack(tempCallback);

    on("tempControl", (program: ITemp) => {
      setControlTemp(program);
    });

    return () => {
      off("tempControl");
    };
  };
  useEffect(tempInit, []);

  const lightProgramInit = () => {
    const savePrograms = (programs: ILightPrgramTimer[]) => {
      console.log(programs);
      sendMessage("lightPrograms", JSON.stringify(programs));
    };

    setSaveLightProgramCallback(savePrograms);

    on("lightPrograms", (program: ILightPrgramTimer[]) => {
      setLightProgram(program);
    });

    return () => {
      off("lightPrograms");
    };
  };
  useEffect(lightProgramInit, []);

  const lightControlInit = () => {
    const callbackLight = (val: TLight) => {
      sendMessage("lightControl", JSON.stringify(val));
    };
    on("lightControl", (light) => {
      console.log("lightControl", light);
      setLightvalue(light, false);
    });
    setCallbacksendToserver(callbackLight);
    return () => {
      off("lightControl");
    };
  };
  useEffect(lightControlInit, []);

  return (
    <>
      {children}
      {/*isConnected ? children : <TextCenterBase>connecting...</TextCenterBase>*/}
    </>
  );
}
