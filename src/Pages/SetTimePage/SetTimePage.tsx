import React, { memo } from "react";
import { SetTimeBtn, SetTimeContainer, SetTimeDate, SetTimeDateContainer, SetTimeDateCurrentDate, SetTimeHeader } from "./SetTimePage.styled";
import { InputBase, SelectBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { useTime } from "../../GlobalStateZustand/useTime";
import { useCurrentTime } from "../../GlobalStateZustand/useCurrentTime";
import { useAlertStore } from "../../GlobalStateZustand/useAlert";
import type { TAlert } from "../../ShareComponent/Alert/Alert";

export interface ITime {
    day: number;
    date: number;
    month: number;
    year: number;
    hour: number;
    min: number;
}

export default function SetTimePage() {

    const dayOfWeek = useTime(x => x.time.day);
    const date = useTime(x => x.time.date);
    const month = useTime(x => x.time.month);
    const year = useTime(x => x.time.year);

    const hour = useTime(x => x.time.hour);
    const min = useTime(x => x.time.min);

    const setTime = useTime(x => x.setTime);
    const saveTime = useTime(x => x.saveTime);

    const setAlert = useAlertStore(x => x.setAlert);
    const setCallBack = useAlertStore(x => x.setCallBack);

    const clickSaveProgram = () => {
        setCallBack(() => { });
        saveTime();
        const alert: TAlert = {
            isshow: true,
            title: "บันทึกสำเร็จ",
            msg: "บันทึกเรียบร้อย",
            icon: "check",
            isShowOkBtn: true,
            isShowDenieBtn: false,
            isShowCancleBtn: false,
            isUseTimer: true,
            timer: 2000
        };
        setAlert(alert);
    }

    const changeDayOfWeek = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        const regXIsNumber = new RegExp("^[0-9]*$");
        if (regXIsNumber.test(value)) {
            const dayOfWeek = Number(value);
            if (dayOfWeek <= 7 && dayOfWeek >= 1) {
                const time: ITime = {
                    date,
                    month,
                    year,
                    hour,
                    min,
                    day: dayOfWeek
                }
                setTime(time);
            }
        }
    }

    const changeDay = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const regXIsNumber = new RegExp("^[0-9]*$");
        if (regXIsNumber.test(value)) {
            const day = Number(value);
            if (day <= 31) {
                const time: ITime = {
                    date: day,
                    month,
                    year,
                    hour,
                    min,
                    day: dayOfWeek
                }
                setTime(time);
            }
        }
    }
    const changeMonth = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const regXIsNumber = new RegExp("^[0-9]*$");
        if (regXIsNumber.test(value)) {

            const month = Number(value);
            if (month <= 12) {
                const time: ITime = {
                    date,
                    month,
                    year,
                    hour,
                    min,
                    day: dayOfWeek
                }
                setTime(time);
            }
        }
    }
    const changeYear = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const regXIsNumber = new RegExp("^[0-9]*$");
        if (regXIsNumber.test(value)) {
            const year = Number(value);
            if (year <= 2100) {
                const time: ITime = {
                    date,
                    month,
                    year,
                    hour,
                    min,
                    day: dayOfWeek
                }
                setTime(time);
            }
        }
    }
    const changeHour = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const regXIsNumber = new RegExp("^[0-9]*$");
        if (regXIsNumber.test(value)) {

            const hour = Number(value);
            if (hour <= 24) {
                const time: ITime = {
                    date,
                    month,
                    year,
                    hour,
                    min,
                    day: dayOfWeek
                };
                setTime(time);
            }

        }
    }
    const changeMin = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const regXIsNumber = new RegExp("^[0-9]*$");
        if (regXIsNumber.test(value)) {
            const min = Number(value);
            if (min <= 59) {
                const time: ITime = {
                    date,
                    month,
                    year,
                    hour,
                    min,
                    day: dayOfWeek
                };
                setTime(time);
            }
        }
    }

    return (
        <>
            <SetTimeContainer>
                <SetTimeHeader>
                    ตั้งเวลา
                </SetTimeHeader>
                <CurrentDateTimeComponent />
                <SetTimeDateContainer>
                    <SetTimeDate>
                        <TextCenterBase> วันที่ :</TextCenterBase>
                        <SelectBase value={dayOfWeek} onChange={changeDayOfWeek}>
                            {
                                ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((x, i) => <option key={i} value={i + 1}>{x}</option>)
                            }
                        </SelectBase>
                        <TextCenterBase>-</TextCenterBase>
                        <InputBase placeholder="วันที่" value={date || ""} onChange={changeDay} />
                        <TextCenterBase>/</TextCenterBase>
                        <InputBase placeholder="เดือน" value={month || ""} onChange={changeMonth} />
                        <TextCenterBase>/</TextCenterBase>
                        <InputBase placeholder="ปี คศ." value={year || ""} onChange={changeYear} />
                    </SetTimeDate>
                </SetTimeDateContainer>
                <SetTimeDateContainer>
                    <SetTimeDate>
                        <TextCenterBase> เวลา24ชม.:</TextCenterBase>
                        <InputBase placeholder="ชั่วโมง" value={hour || ""} onChange={changeHour} />
                        <TextCenterBase>:</TextCenterBase>
                        <InputBase placeholder="นาที" value={min || ""} onChange={changeMin} />
                    </SetTimeDate>
                </SetTimeDateContainer>
                <SetTimeBtn onClick={clickSaveProgram}>
                    บันทึก
                </SetTimeBtn>
            </SetTimeContainer>
        </>
    )
}

const CurrentDateTimeComponent = memo(() => {
    const currentDate = useCurrentTime(x => x.dateTime.date);
    const currentDay = useCurrentTime(x => x.dateTime.day);
    const currentMonth = useCurrentTime(x => x.dateTime.month);
    const currentYear = useCurrentTime(x => x.dateTime.year);
    const currentHour = useCurrentTime(x => x.dateTime.hour);
    const currentMin = useCurrentTime(x => x.dateTime.min);
    return (<>
        <SetTimeDateCurrentDate>
            วันนี้วันที่: {`${currentDay}-${currentDate}/${currentMonth}/${currentYear}`} เวลา: {currentHour}:{currentMin}
        </SetTimeDateCurrentDate>
    </>);
});