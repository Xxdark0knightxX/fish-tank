import React, { memo, useEffect, useState } from "react";
import {
  CardControlText,
  CardItemContainer,
  CardItemControl,
  CardItemICon,
  CardItemText,
  CardItemTitle,
  ControlFeed,
  ControlFilterTextContainer,
  ControlFilterTextContainerText,
} from "./CardItemComponent.styled";
import { FaLightbulb, FaTemperatureLow, FaWifi } from "react-icons/fa";
import { GiTimeBomb } from "react-icons/gi";
import {
  MdFilterList,
  MdOutlineCleaningServices,
  MdOutlinePublishedWithChanges,
} from "react-icons/md";
import { RiWaterPercentFill } from "react-icons/ri";
import { AiFillControl } from "react-icons/ai";
import { FaBowlFood } from "react-icons/fa6";
import { BsBoxArrowInLeft, BsBoxArrowInRight } from "react-icons/bs";
import SwitchButton from "../../../../ShareComponent/SwitchButton/SwitchButton";
import {
  BtnSuccessBase,
  SelectBase,
  TextCenterBase,
} from "../../../../ShareComponent/Template/Template.styled";
import { useControlMechin } from "../../../../GlobalStateZustand/useControlMeChen";
import { useControlTemp } from "../../../../GlobalStateZustand/useControlTemp";
import { useWaterPump } from "../../../../GlobalStateZustand/useWaterPump";
import { useGraphTemp } from "../../../../GlobalStateZustand/useGraphTemp";
import { useFilterControl } from "../../../../GlobalStateZustand/useFilter";
import { useWifiStore } from "../../../../GlobalStateZustand/useWifi";
import { useChangeWaterStore } from "../../../../GlobalStateZustand/useChangeWater";
import { AddDays } from "../../../../ShareFunction/CalcualteTime";
import { useCurrentTime } from "../../../../GlobalStateZustand/useCurrentTime";
import { useControlUV } from "../../../../GlobalStateZustand/useControlUv";
import { useFeedFoodControl } from "../../../../GlobalStateZustand/useFeedFoodControl";
import { useGraphPh } from "../../../../GlobalStateZustand/useGraphPh";

type Props = {
  icon: React.ReactNode;
  title: string;
  text: React.ReactNode;
  control?: React.ReactNode;
  isMergTextAndControl?: boolean;
};

export default function CardItemComponent({
  icon,
  title,
  text,
  control,
  isMergTextAndControl = false,
}: Props) {
  return (
    <>
      <CardItemContainer $isMergControl={isMergTextAndControl}>
        <CardItemICon>{icon}</CardItemICon>
        <CardItemTitle>{title}</CardItemTitle>
        <CardItemText>{text}</CardItemText>
        {isMergTextAndControl ? null : (
          <CardItemControl>{control}</CardItemControl>
        )}
      </CardItemContainer>
    </>
  );
}

export const CardTempControlComponent = memo(() => {
  const turnState = useControlTemp((x) => x.turnState);
  const graphTempsCurrent = useGraphTemp((x) => x.graphTempsCurrent);
  const isOn = useControlTemp((x) => x.temp.isOn);

  return (
    <>
      <CardItemComponent
        title={"ควบคุมอุณภูมิ"}
        text={
          <CardControlText $isWorking={isOn}>
            {isOn ? "เปิดอยู่" : "ปิดอยู่ "}{" "}
            {graphTempsCurrent.length > 0
              ? graphTempsCurrent[graphTempsCurrent.length - 1].temp
              : 0}
            C
          </CardControlText>
        }
        control={<SwitchButton isOpen={isOn} onClick={turnState} />}
        icon={<FaTemperatureLow />}
      />
    </>
  );
});

export const CardTimeComponent = memo(() => {
  const day = useCurrentTime((x) => x.dateTime.day);
  const date = useCurrentTime((x) => x.dateTime.date);
  const month = useCurrentTime((x) => x.dateTime.month);
  const year = useCurrentTime((x) => x.dateTime.year);

  const hour = useCurrentTime((x) => x.dateTime.hour);
  const min = useCurrentTime((x) => x.dateTime.min);

  return (
    <CardItemComponent
      isMergTextAndControl
      title={"เวลา"}
      text={`${day}  ${date}-${month}-${year} ${hour}:${min}`}
      icon={<GiTimeBomb />}
    />
  );
});

export const CardChangeWaterComponent = memo(() => {
  const isOn = useWaterPump((x) => x.isChangingWater);
  const toggleChangingWater = useWaterPump((x) => x.toggleChangingWater);
  return (
    <>
      <CardItemComponent
        title={"เปลี่ยนน้ำทันทีเมื่อกด"}
        text={
          <CardControlText $isWorking={isOn}>
            {isOn ? "กำลังเปลี่ยน" : "เปลี่ยนทันที"}
          </CardControlText>
        }
        control={<SwitchButton isOpen={isOn} onClick={toggleChangingWater} />}
        icon={<MdOutlinePublishedWithChanges />}
      />
    </>
  );
});

export const CardFillterWaterComponent = memo(() => {
  const dayLeft = useFilterControl((x) => x.filter.dayLeft);
  const setCleaned = useFilterControl((x) => x.setCleaned);
  return (
    <CardItemComponent
      isMergTextAndControl
      title={"กรองน้ำ"}
      text={
        <ControlFilterTextContainer>
          <ControlFilterTextContainerText>
            อีก {dayLeft}วันล้างกรอง
          </ControlFilterTextContainerText>
          <BtnSuccessBase onClick={setCleaned}>ล้างแล้ว</BtnSuccessBase>
        </ControlFilterTextContainer>
      }
      icon={<MdFilterList />}
    />
  );
});

export const CardUVLightComponent = memo(() => {
  const isOn = useControlUV((x) => x.isOn);
  const toggleUVIsOn = useControlUV((x) => x.toggleUVIsOn);
  return (
    <>
      <CardItemComponent
        title={"แสงuv"}
        text={
          <CardControlText $isWorking={isOn}>
            {isOn ? "กำลังฆ่าเชื้อ" : "ปิดการใช้งาน"}
          </CardControlText>
        }
        icon={<FaLightbulb />}
        control={<SwitchButton isOpen={isOn} onClick={toggleUVIsOn} />}
      />
    </>
  );
});

export const CardWaterInComponent = memo(() => {
  const isOn = useWaterPump((x) => x.pumpWaterInIsOn);
  const isChangingWater = useWaterPump((x) => x.isChangingWater);
  const toggleWaterIn = useWaterPump((x) => x.toggleWaterIn);

  return (
    <CardItemComponent
      title={"เปิดน้ำเข้า"}
      control={
        isChangingWater ? (
          <TextCenterBase style={{ fontSize: "0.75rem" }}>
            กำลังเปลี่ยนน้ำ
          </TextCenterBase>
        ) : (
          <SwitchButton isOpen={isOn} onClick={toggleWaterIn} />
        )
      }
      text={
        <CardControlText $isWorking={isOn}>
          {isOn ? "กำลังดูดน้ำเข้า" : "ดูดน้ำเอง"}
        </CardControlText>
      }
      icon={<BsBoxArrowInLeft />}
    />
  );
});

export const CardWaterOutComponent = memo(() => {
  const isOn = useWaterPump((x) => x.pumpWaterOutIsOn);
  const isChangingWater = useWaterPump((x) => x.isChangingWater);
  const toggleWaterOut = useWaterPump((x) => x.toggleWaterOut);
  return (
    <CardItemComponent
      title={"ถ่ายน้ำออก"}
      control={
        isChangingWater ? (
          <TextCenterBase style={{ fontSize: "0.75rem" }}>
            กำลังเปลี่ยนน้ำ
          </TextCenterBase>
        ) : (
          <SwitchButton isOpen={isOn} onClick={toggleWaterOut} />
        )
      }
      text={
        <CardControlText $isWorking={isOn}>
          {isOn ? "กำลังดูดน้ำออก" : "ถ่ายน้ำเอง"}
        </CardControlText>
      }
      icon={<BsBoxArrowInRight />}
    />
  );
});

export const CardFeedComponent = memo(() => {
  const isFeeding = useFeedFoodControl((x) => x.feed.isFeeding);
  const feedCount = useFeedFoodControl((x) => x.feed.feedCount);
  const totalCount = useFeedFoodControl((x) => x.feed.totalCount);
  const clickFeed = useFeedFoodControl((x) => x.clickFeed);
  const [turn, setTurn] = useState(1);

  return (
    <CardItemComponent
      title={`ให้อาหารแล้ว  ${feedCount}/${totalCount}   รอบ`}
      isMergTextAndControl
      text={
        <ControlFeed>
          <SelectBase
            value={turn}
            onChange={(e) => setTurn(Number(e.target.value))}
          >
            {Array.from({ length: 20 })
              .map((_, i) => i + 1)
              .map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
          </SelectBase>
          <span>รอบ</span>
          {isFeeding ? (
            <TextCenterBase>กำลังให้อาหาร</TextCenterBase>
          ) : (
            <BtnSuccessBase onClick={clickFeed(turn)}>ให้อาหาร</BtnSuccessBase>
          )}
        </ControlFeed>
      }
      icon={<FaBowlFood />}
    />
  );
});

export const CardControlThisMechinComponent = memo(() => {
  const isOn = useControlMechin((x) => x.isWorking);
  const setToggleWorking = useControlMechin((x) => x.setToggleWorking);

  return (
    <>
      <CardItemComponent
        title={"การทำงานเครื่อง"}
        text={
          <CardControlText $isWorking={isOn}>
            {isOn ? "กำลังทำงาน" : "หยุดการทำงาน"}
          </CardControlText>
        }
        control={<SwitchButton isOpen={isOn} onClick={setToggleWorking} />}
        icon={<AiFillControl />}
      />
    </>
  );
});

export const CardPHComponent = memo(() => {
  const graphPhsCurrent = useGraphPh((x) => x.graphPhsCurrent);
  return (
    <CardItemComponent
      isMergTextAndControl
      title={"ค่าPHปัจจุบัน"}
      text={`${
        graphPhsCurrent.length > 0
          ? graphPhsCurrent[graphPhsCurrent.length - 1].ph
          : 0
      } ph`}
      icon={<RiWaterPercentFill />}
    />
  );
});

export const CardCleanDayComponent = memo(() => {
  const [dayLeft, setDayLeft] = useState(0);
  const everyDate = useChangeWaterStore((x) => x.changeWater.everyDate);

  const calculateDate = () => {
    const toDay = new Date(Date.now());
    const date = everyDate - toDay.getDate();
    if (date < 1) {
      toDay.setDate(everyDate);
      let currMonth = toDay.getMonth();
      let nextMonthCount = 0;
      for (let day = 0; day < 32; day++) {
        const addedDay = AddDays(toDay, day);
        if (addedDay.getMonth() != currMonth) break;
        nextMonthCount++;
      }
      const left = everyDate + nextMonthCount;
      setDayLeft(left);
    } else {
      setDayLeft(date);
    }
  };

  useEffect(calculateDate, [everyDate]);

  return (
    <CardItemComponent
      isMergTextAndControl
      title={"วันเปลี่ยนน้ำ"}
      text={`อีก  ${dayLeft}  วัน`}
      icon={<MdOutlineCleaningServices />}
    />
  );
});

export const CardWifiStatusComponent = memo(() => {
  const connectedIp = useWifiStore((x) => x.connexted.connectedIp);
  const connectedName = useWifiStore((x) => x.connexted.connectedName);
  //const loadAsync = useWifiStore(x => x.loadAsync);

  const initWifi = () => {
    //loadAsync();
  };
  useEffect(initWifi, []);
  return (
    <CardItemComponent
      isMergTextAndControl
      title={`wifi:${connectedName}`}
      text={connectedIp}
      icon={<FaWifi />}
    />
  );
});
