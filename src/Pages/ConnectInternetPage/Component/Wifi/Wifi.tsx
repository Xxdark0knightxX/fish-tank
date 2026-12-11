import { useEffect, useRef, useState } from 'react'
import { WifiCardContainer, WifiCardControl, WifiPassword, WifiPasswordWrapper, WifiWrapperText } from './WifiConnect.styled'
import { BtnPrimaryBase, BtnSuccessBase, BtnWarnBase, IConTextCenterBase } from '../../../../ShareComponent/Template/Template.styled';
import { FaEye, FaEyeSlash, FaWifi } from 'react-icons/fa';
import { useWifiStore } from '../../../../GlobalStateZustand/useWifi';
import type { TAlert, TAlertType } from '../../../../ShareComponent/Alert/Alert';
import { useAlertStore } from '../../../../GlobalStateZustand/useAlert';

export interface IWifi {
    name: string;
    isConnected: boolean;
    db: number;
    chanel: number;
    encrypt: string;
    passWord?: string;
}

type TProp = {
    index: number;
} & IWifi;

export default function Wifi({ index, name, isConnected, db, encrypt, chanel, passWord }: TProp) {

    const setAlert = useAlertStore(x => x.setAlert);
    const setCallBack = useAlertStore(x => x.setCallBack);

    const clickConnectStore = useWifiStore(x => x.clickConnect);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isShow, setIsShow] = useState(false);
    const [isShowPass, setIsShowPass] = useState(false);
    const [pass, setPass] = useState(passWord || "");

    const confirm = (type: TAlertType) => {
        if (type == "OK") {
            setIsShow(prev => !prev);
            clickConnectStore({ pass, name });
        }
    }
    const clickConnect = async () => {

        setPass("");
        setCallBack(confirm);

        const alert: TAlert = {
            isshow: true,
            title: 'คำเตือน',
            msg: 'หากกดแล้วจะหลุดจากการเชื่อมต่อหากเชื่อมต่อสำเร็จ',
            icon: "danger",
            isShowOkBtn: true,
            isShowDenieBtn: true,
            isShowCancleBtn: true,
            isUseTimer: false
        }
        setAlert(alert);
    }

    const focusInput = () => {
        if (isShowPass) inputRef.current?.focus();
    }
    useEffect(focusInput, []);

    return (
        <>
            <WifiCardContainer $isConnected={isConnected}>

                <WifiCardControl $isShow={isShow}>
                    <WifiWrapperText>
                        <IConTextCenterBase>
                            {index}  &nbsp;&nbsp; <FaWifi /> &nbsp; {name}
                        </IConTextCenterBase>
                        <IConTextCenterBase >ENCRYPT:{encrypt} &nbsp; CH.:{chanel} &nbsp;RSSI.:{db}dBm.</IConTextCenterBase>
                    </WifiWrapperText>
                    <WifiPasswordWrapper>
                        <WifiPassword $show={isShowPass} ref={inputRef} value={pass} onChange={(e) => setPass(e.target.value)} />
                        <BtnWarnBase onClick={() => setIsShowPass(prev => !prev)}>{isShowPass ? <FaEyeSlash /> : <FaEye />}</BtnWarnBase>
                    </WifiPasswordWrapper>
                </WifiCardControl>
                {
                    isShow ? <BtnSuccessBase onClick={clickConnect}>เชื่อมต่อ</BtnSuccessBase> : <BtnPrimaryBase onClick={() => setIsShow(prev => !prev)}>ใส่รหัสผ่าน</BtnPrimaryBase>
                }
            </WifiCardContainer>
        </>
    )
}