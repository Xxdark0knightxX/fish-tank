
import React, { useEffect, useRef, useState } from 'react';
import SwitchButton from '../SwitchButton/SwitchButton'
import { TimePickerControlContainer, TimePickerControlDayBtn, TimePickerControlDayContainer, TimePickerControlHeader, TimePickerControlHeaderDeleteBtn, TimePickerControlHeaderEditBtn, TimePickerControlHeaderName, TimePickerControlHeaderNo, TimePickerControlTimeContainer, TimePickerControlTimeWrapperContainer, TimePickerTime } from './TimePickerControl.styled'
import { FaEdit, FaSave, FaTimes } from 'react-icons/fa'
import SelectTimePopup from './Component/SelectTimePopup/SelectTimePopup';
import { InputBase } from '../Template/Template.styled';

export interface ITime {
    id: number;
    name: string;
    hour: number;
    min: number;
    isOn: boolean;

    sun: boolean;
    mon: boolean;
    tue: boolean;
    wed: boolean;
    thu: boolean;
    fri: boolean;
    sat: boolean;
}

export interface ITimePickerProp<T extends ITime> {
    time: T;
    control?: React.ReactNode;
    changTime: (time: T & {}) => void;
    deleteProgram: (id: number) => () => void;
}

export default function TimePickerControl<T extends ITime>({ time, deleteProgram, changTime, control }: ITimePickerProp<T>) {
    const [isEditeName, setIsEditName] = useState(false);
    const [isShowSelectTime, setIsShowSelectTime] = useState(false);
    const [name, setName] = useState(time.name);
    const inputRef = useRef<HTMLInputElement | null>(null);


    const clickSelectDay = (day: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun") => () => {
        const t = { ...time };
        switch (day) {
            case "sun":
                t.sun = !t.sun;
                break;
            case "mon":
                t.mon = !t.mon;
                break;
            case "tue":
                t.tue = !t.tue;
                break;
            case "wed":
                t.wed = !t.wed;
                break;
            case "thu":
                t.thu = !t.thu;
                break;
            case "fri":
                t.fri = !t.fri;
                break;
            case "sat":
                t.sat = !t.sat;
                break;
        }
        changTime && changTime(t);
    }
    const clickChangeTime = (hour: number, min: number) => {
        const t = { ...time };
        t.hour = hour;
        t.min = min;
        changTime && changTime(t);
        setIsShowSelectTime(false);
    }
    const clickIsOn = () => {
        const t = { ...time };
        t.isOn = !t.isOn;
        changTime && changTime(t);
    }
    const updateName = () => {
        if (!isEditeName) {
            const t = { ...time };
            t.name = name;
            changTime && changTime(t);
        }
    }
    const focusChangeName = () => {
        if (isEditeName)
            inputRef.current?.focus();
    }
    useEffect(updateName, [isEditeName]);
    useEffect(focusChangeName, [isEditeName]);

    return (
        <>
            <TimePickerControlContainer $isOn={time.isOn}>
                <TimePickerControlHeader>
                    <TimePickerControlHeaderNo>{time.id}.</TimePickerControlHeaderNo>
                    {
                        isEditeName ?
                            <InputBase ref={inputRef} value={name} onChange={(e) => name.length < 40 ? setName(e.target.value) : null} />
                            :
                            <TimePickerControlHeaderName>
                                {time.name}
                            </TimePickerControlHeaderName>
                    }
                    <TimePickerControlHeaderEditBtn $isEdit={isEditeName} onClick={() => setIsEditName(prev => !prev)}>
                        {
                            isEditeName ? <FaSave /> : <FaEdit />
                        }
                    </TimePickerControlHeaderEditBtn>
                    <TimePickerControlHeaderDeleteBtn onClick={deleteProgram(time.id)}>
                        <FaTimes />
                    </TimePickerControlHeaderDeleteBtn>
                </TimePickerControlHeader>
                <TimePickerControlTimeContainer>
                    <TimePickerControlTimeWrapperContainer onClick={() => setIsShowSelectTime(prev => !prev)}>
                        <TimePickerTime>เวลา</TimePickerTime>
                        <TimePickerTime>{time.hour}</TimePickerTime>
                        <TimePickerTime>:</TimePickerTime>
                        <TimePickerTime>{time.min}</TimePickerTime>
                    </TimePickerControlTimeWrapperContainer>
                    <SwitchButton
                        isOpen={time.isOn}
                        onClick={clickIsOn} />
                </TimePickerControlTimeContainer>
                <TimePickerControlDayContainer>
                    <TimePickerControlDayBtn $isActive={time.sun} onClick={clickSelectDay("sun")}>
                        อา
                    </TimePickerControlDayBtn>
                    <TimePickerControlDayBtn $isActive={time.mon} onClick={clickSelectDay("mon")}>
                        จัน
                    </TimePickerControlDayBtn>
                    <TimePickerControlDayBtn $isActive={time.tue} onClick={clickSelectDay("tue")}>
                        อัง
                    </TimePickerControlDayBtn>
                    <TimePickerControlDayBtn $isActive={time.wed} onClick={clickSelectDay("wed")}>
                        พุธ
                    </TimePickerControlDayBtn>
                    <TimePickerControlDayBtn $isActive={time.thu} onClick={clickSelectDay("thu")}>
                        พฤ
                    </TimePickerControlDayBtn>
                    <TimePickerControlDayBtn $isActive={time.fri} onClick={clickSelectDay("fri")}>
                        ศุก
                    </TimePickerControlDayBtn>
                    <TimePickerControlDayBtn $isActive={time.sat} onClick={clickSelectDay("sat")}>
                        เสา
                    </TimePickerControlDayBtn>
                </TimePickerControlDayContainer>
                {
                    control
                }
            </TimePickerControlContainer>
            {
                isShowSelectTime && <SelectTimePopup hour={time.hour} min={time.min} save={clickChangeTime} close={() => setIsShowSelectTime(prev => !prev)} />
            }

        </>
    )
};