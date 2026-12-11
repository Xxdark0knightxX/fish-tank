import React from "react";
import { FilterBody, FilterBodyControl, FilterBodyWrapper, FilterContainer, FilterControlExpand, FilterControlExpandHeader, FilterControlExpandHeaderText, FilterControlResetFilter, FilterControlSpeed, FilterControlSpeedWrapper, FilterHeader, FilterUVContainer } from "./FilterPage.styled";
import SwitchButton from "../../ShareComponent/SwitchButton/SwitchButton";
import { IConTextCenterBase, RangeInputBase, SelectBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { useFilterControl } from "../../GlobalStateZustand/useFilter";
import { MdOutlineLightMode } from "react-icons/md";
import { useControlUV } from "../../GlobalStateZustand/useControlUv";

export type TDueDateClean = {
  date: number;
  month: number;
  year: number;
}

export type TFilter = {
  isOn: boolean;
  everyDate: number;
  speed: number;
  dayLeft: number;
}

export default function FilterPage() {
  const isOn = useFilterControl(x => x.filter.isOn);
  const everyDate = useFilterControl(x => x.filter.everyDate);
  const speed = useFilterControl(x => x.filter.speed);
  const dayLeft = useFilterControl(x => x.filter.dayLeft);

  const setFilter = useFilterControl(x => x.setFilter);

  const changeOnOff = () => {
    const filter: TFilter = {
      isOn: !isOn,
      everyDate,
      speed,
      dayLeft,
    }
    setFilter(filter);
  }
  const changeDate = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const filter: TFilter = {
      isOn,
      everyDate: Number(e.target.value),
      speed,
      dayLeft,
    }
    setFilter(filter);

  }
  const changeRange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filter: TFilter = {
      isOn,
      everyDate,
      speed: Number(e.target.value),
      dayLeft,
    }
    setFilter(filter);
  }
  return (
    <>
      <FilterContainer>
        <FilterHeader>
          ตั้งค่าระบบกรอง
        </FilterHeader>
        <ControlUVComponent />
        <FilterControlExpand $isShow={isOn}>
          <FilterControlExpandHeader>
            <FilterControlExpandHeaderText>
              เปิดการทำงาน
            </FilterControlExpandHeaderText>
            <SwitchButton isOpen={isOn} onClick={changeOnOff} />
          </FilterControlExpandHeader>
          <FilterBody>
            <FilterBodyWrapper>
              <FilterBodyControl>
                <TextCenterBase>เลือกวันที่ทำความสะอาดกรองทุก</TextCenterBase>
                <SelectBase value={everyDate} onChange={changeDate}>
                  {
                    Array.from({ length: 12 }).map((_, i) => (i + 1) * 30).map(x => <option key={x} value={x}>{x}วัน</option>)
                  }
                </SelectBase>
              </FilterBodyControl>
              <FilterControlSpeedWrapper>
                <FilterControlSpeed>
                  <span>ความเร็วการดูดน้ำ</span>
                  <RangeInputBase min={0} step={0.01} max={1} value={speed} onChange={changeRange} />
                  <span>{(speed * 100).toFixed(2)}%</span>
                </FilterControlSpeed>
              </FilterControlSpeedWrapper>
            </FilterBodyWrapper>
          </FilterBody>
        </FilterControlExpand>
        <CleanedDateComponent />
      </FilterContainer>
    </>
  )
}

const ControlUVComponent = () => {
  const uvisOn = useControlUV(x => x.isOn);
  const toggleUVIsOn = useControlUV(x => x.toggleUVIsOn);
  return (<>
    <FilterUVContainer>
      <IConTextCenterBase><MdOutlineLightMode />  &nbsp;&nbsp; หลอด uv</IConTextCenterBase>
      <SwitchButton isOpen={uvisOn} onClick={toggleUVIsOn} />
    </FilterUVContainer>
  </>);
}

const CleanedDateComponent = () => {
  const dayLeft = useFilterControl(x => x.filter.dayLeft);
  const date = useFilterControl(x => x.cleanDate.date);
  const month = useFilterControl(x => x.cleanDate.month);
  const year = useFilterControl(x => x.cleanDate.year);
  const setCleaned = useFilterControl(x => x.setCleaned);

  return (
    <>
      <FilterControlResetFilter onClick={setCleaned}>
        {`${date}/${month}/${year}`} เหลือ {dayLeft} วันทำความสะอาดกรอง กดเพื่อรีเซ็ต
      </FilterControlResetFilter>
    </>);
}