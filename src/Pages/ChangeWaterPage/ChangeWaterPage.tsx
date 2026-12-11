
import { BtnFill, BtnOut, ChangeWaterBodyWrapper, ChangeWaterControlContainer, ChangeWaterControlSpeed, ChangeWaterControlSpeedWrapper, ChangeWaterPageBody, ChangeWaterPageContainer, ChangeWaterPageExpand, ChangeWaterPageExpandHeader, ChangeWaterPageExpandHeaderText, ChangeWaterPageHeader } from "./ChangeWaterPage.styled";
import SwitchButton from "../../ShareComponent/SwitchButton/SwitchButton";
import { IConTextCenterBase, RangeInputBase, SelectBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { FaFillDrip } from "react-icons/fa";
import { FaGlassWaterDroplet } from "react-icons/fa6";
import { useChangeWaterStore } from "../../GlobalStateZustand/useChangeWater";
import { memo } from "react";
import { useWaterPump } from "../../GlobalStateZustand/useWaterPump";
import { CardChangeWaterComponent } from "../MainPage/Components/Card/CardItemComponent";

export interface IChangeWater {
    isOn: boolean;
    everyDate: number;
    speed: number;
}

export default function ChangeWaterPage() {
    const isOn = useChangeWaterStore(x => x.changeWater.isOn);
    const everyDate = useChangeWaterStore(x => x.changeWater.everyDate);
    const speed = useChangeWaterStore(x => x.changeWater.speed);
    const changeOnOff = useChangeWaterStore(x => x.changeOnOff);
    const changeDate = useChangeWaterStore(x => x.changeDate);
    const changeWaterSpeed = useChangeWaterStore(x => x.changeWaterSpeed);

    return (
        <>
            <ChangeWaterPageContainer>
                <ChangeWaterPageHeader>
                    ตั้งค่าระบบเปลี่ยนน้ำ
                </ChangeWaterPageHeader>
                <ChangeWaterPageExpand $isShow={isOn}>
                    <ChangeWaterPageExpandHeader>
                        <ChangeWaterPageExpandHeaderText>
                            เปิดการทำงาน
                        </ChangeWaterPageExpandHeaderText>
                        <SwitchButton isOpen={isOn} onClick={changeOnOff} />
                    </ChangeWaterPageExpandHeader>
                    <ChangeWaterPageBody>
                        <ChangeWaterBodyWrapper>

                            <IConTextCenterBase>
                                <ChangeWaterControlContainer>
                                    <TextCenterBase>เปลี่ยนน้ำ</TextCenterBase>
                                    <SelectBase value={everyDate} onChange={changeDate}>
                                        {
                                            Array.from({ length: 28 }).map((_, i) => i + 1).map(x => <option key={x} value={x}>ทุกวันที่{x}</option>)
                                        }
                                    </SelectBase>
                                </ChangeWaterControlContainer>
                            </IConTextCenterBase>

                            <ChangeWaterControlSpeedWrapper>
                                <ChangeWaterControlSpeed>
                                    <TextCenterBase>ความเร็วการดูดน้ำ</TextCenterBase>
                                    <RangeInputBase min={0} step={0.01} max={1} value={speed} onChange={changeWaterSpeed} />
                                    <TextCenterBase>{(speed * 100).toFixed(2)}%</TextCenterBase>
                                </ChangeWaterControlSpeed>
                            </ChangeWaterControlSpeedWrapper>

                        </ChangeWaterBodyWrapper>
                    </ChangeWaterPageBody>
                </ChangeWaterPageExpand>
                <CardChangeWaterComponent />
                <FillWaterComponent />
                <PumpWaterOutComponent />

            </ChangeWaterPageContainer>
        </>
    )
}

const FillWaterComponent = memo(() => {
    const isOn = useWaterPump(x => x.pumpWaterInIsOn);
    const toggleWaterIn = useWaterPump(x => x.toggleWaterIn);
    return (
        <>
            <BtnFill $isOn={isOn} onClick={toggleWaterIn}>
                <FaFillDrip />  &nbsp;&nbsp;
                {isOn ? "กำลังเติมน้ำ" : "เติมน้ำจนเต็ม"}
            </BtnFill>
        </>);
});

const PumpWaterOutComponent = memo(() => {
    const isOn = useWaterPump(x => x.pumpWaterOutIsOn);
    const toggleWaterOut = useWaterPump(x => x.toggleWaterOut);
    return (
        <>
            <BtnOut $isOn={isOn} onClick={toggleWaterOut}>
                <FaGlassWaterDroplet />  &nbsp;&nbsp;
                {isOn ? "กำลังดูดน้ำออก" : "ดูดน้ำออก"}
            </BtnOut>
        </>);
});