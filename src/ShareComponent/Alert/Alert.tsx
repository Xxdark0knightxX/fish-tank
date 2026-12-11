import React, { useEffect } from 'react'
import { AlertButtonContainer, AlertCancleBtn, AlertContainer, AlertContent, AlertDenieBtn, AlertHeader, AlertIcon, AlertOkBtn, FrameAlertGard } from './Alert.styled';
import { IoIosWarning } from 'react-icons/io';
import { useAlertStore } from '../../GlobalStateZustand/useAlert';
import { MdDangerous } from 'react-icons/md';
import { FaCheckCircle, FaQuestionCircle } from 'react-icons/fa';

export type TAlertType = "OK" | "CANCLE" | "DENIE";

export type TAlert = {
    isshow: boolean;
    title: string;
    msg: string;
    icon: "warn" | "question" | "danger" | "check",
    isShowOkBtn: boolean;
    okBtnContent?: React.ReactNode;
    isShowDenieBtn: boolean;
    denieBtnContent?: React.ReactNode;
    isShowCancleBtn: boolean;
    cancleBtnContent?: React.ReactNode;
    timer?: number;
    isUseTimer: boolean;
}

export default function Alert() {
    const isshow = useAlertStore(x => x.alert.isshow);
    const title = useAlertStore(x => x.alert.title);
    const msg = useAlertStore(x => x.alert.msg);
    const icon = useAlertStore(x => x.alert.icon);
    const isShowOkBtn = useAlertStore(x => x.alert.isShowOkBtn);
    const okBtnContent = useAlertStore(x => x.alert.okBtnContent);
    const isShowDenieBtn = useAlertStore(x => x.alert.isShowDenieBtn);
    const denieBtnContent = useAlertStore(x => x.alert.denieBtnContent);
    const isShowCancleBtn = useAlertStore(x => x.alert.isShowCancleBtn);
    const cancleBtnContent = useAlertStore(x => x.alert.cancleBtnContent);
    const timer = useAlertStore(x => x.alert.timer);
    const isUseTimer = useAlertStore(x => x.alert.isUseTimer);


    const callCallbackOnClick = useAlertStore(x => x.callCallbackOnClick);
    const timerClose = () => {
        let t: NodeJS.Timeout | null = null;
        if (timer && isUseTimer) {
            t = setTimeout(() => {
                callCallbackOnClick("OK")();
            }, timer);
        }

        return () => {
            t && clearTimeout(t);
        }
    }
    useEffect(timerClose, [timer, isUseTimer, isshow]);
    return (
        <>
            <FrameAlertGard $isShow={isshow} onClick={callCallbackOnClick("DENIE")}>

            </FrameAlertGard>
            <AlertContainer $isShow={isshow}>
                <AlertHeader>
                    {title}
                </AlertHeader>
                <AlertIcon $type={icon}>
                    {
                        icon == "danger" ? <MdDangerous /> : null
                    }
                    {
                        icon == "question" ? <FaQuestionCircle /> : null
                    }
                    {
                        icon == "warn" ? <IoIosWarning /> : null
                    }
                    {
                        icon == "check" ? <FaCheckCircle /> : null
                    }
                </AlertIcon>
                <AlertContent>
                    {msg}
                </AlertContent>
                <AlertButtonContainer>
                    {
                        isShowOkBtn ? <AlertOkBtn onClick={callCallbackOnClick("OK")}>{okBtnContent ? okBtnContent : "ตกลง"}</AlertOkBtn> : null
                    }
                    {
                        isShowDenieBtn ? <AlertDenieBtn onClick={callCallbackOnClick("DENIE")}>{denieBtnContent ? denieBtnContent : "ข้าม"}</AlertDenieBtn> : null
                    }
                    {
                        isShowCancleBtn ? <AlertCancleBtn onClick={callCallbackOnClick("CANCLE")}>{cancleBtnContent ? cancleBtnContent : "ยกเลิก"}</AlertCancleBtn> : null
                    }
                </AlertButtonContainer>
            </AlertContainer>
        </>
    )
}