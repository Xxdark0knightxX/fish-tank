import { memo, useEffect } from "react";
import { useWifiStore } from "../../GlobalStateZustand/useWifi";
import { BtnPrimaryBase, InputBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import Wifi, { type IWifi } from "./Component/Wifi/Wifi";
import { ConnectInternetContainer, ConnectInternetContainerWifiWraper, ConnectInternetMachineNameContainer, ConnectInternetMachineNameContainerWrapper, ConnectInternetMachineWifi, ConnectInternetMachineWifiWrapper, ConnectInternetPageContainer, ConnectInternetPageHeader, ConnectInternetPageHeaderSelect, ErrorMsg, ReflashBtn } from "./ConnectInternetPage.styled";
import { CValidation, useAutoValidate } from "../../Hooks/useAutoValidate";
import { useAlertStore } from "../../GlobalStateZustand/useAlert";
import type { TAlert, TAlertType } from "../../ShareComponent/Alert/Alert";
import { useMechinName } from "../../GlobalStateZustand/useMechinName";
import { useIServerWifi } from "../../GlobalStateZustand/useServerWifi";

export type TConnected = {
    wifis: IWifi[];
    connectedIp: string;
    connectedName: string;
}

export default function ConnectInternetPage() {
    const wifis = useWifiStore(x => x.connexted.wifis);
    const connectedIp = useWifiStore(x => x.connexted.connectedIp);
    const isLoading = useWifiStore(x => x.isLoading);
    const connectedName = useWifiStore(x => x.connexted.connectedName);
    const clickLoadWifi = useWifiStore(x => x.clickLoadWifi);

    return (
        <>
            <ConnectInternetPageContainer>
                <ConnectInternetPageHeader>
                    ตั้งค่าการเชื่อมต่ออินเทอร์เน็ต
                </ConnectInternetPageHeader>
                <ConnectInternetContainer>
                    <ConnectInternetPageHeaderSelect>
                        เลือกwifiที่ต้องการเชื่อมต่อ <ReflashBtn onClick={clickLoadWifi}>refrash</ReflashBtn>
                    </ConnectInternetPageHeaderSelect>
                    <TextCenterBase>
                        Wifi: {connectedName} IP: {connectedIp}
                    </TextCenterBase>
                    <ConnectInternetContainerWifiWraper>
                        {
                            isLoading ? <TextCenterBase>Loading...</TextCenterBase> : wifis.map((x, i) => <Wifi key={i} index={i + 1} isConnected={x.isConnected} name={x.name} db={x.db} chanel={x.chanel} encrypt={x.encrypt} />)
                        }
                    </ConnectInternetContainerWifiWraper>
                </ConnectInternetContainer>
                <ChangeMachineNameComponent />
                <ChangeWifiMachineNameComponent />
            </ConnectInternetPageContainer>
        </>
    )
}

const ChangeMachineNameComponent = memo(() => {
    const setAlertCallBack = useAlertStore(x => x.setCallBack);
    const setAlet = useAlertStore(x => x.setAlert);

    const setName = useMechinName(x => x.setName);
    const name = useMechinName(x => x.name);
    const isLoading = useMechinName(x => x.isLoading);
    const machineName = useAutoValidate(new CValidation().MinLength(5, "ตัวอักษรขั้นต่ำ5ตัว").MaxLength(100, "ไม่เกิน31ตัวอักษร"));

    const submit = () => {
        const alert: TAlert = {
            isshow: true,
            title: "เปลี่ยนชื่อ",
            msg: "หน้าเว็บหน้าแรกจะบอกชื่อไหม่",
            icon: "question",
            isShowOkBtn: true,
            isShowDenieBtn: true,
            isShowCancleBtn: true,
            isUseTimer: false
        }
        if (machineName.isValid) {
            setAlertCallBack(confirmCallback);
        } else {
            alert.title = "เกิดข้อผิดพลาด";
            alert.icon = "warn";
            alert.msg = "กรุณากรอกข้อมูลให้ถูกต้อง";
            alert.isShowCancleBtn = false;
            alert.isShowDenieBtn = false;
        }

        setAlet(alert);
    }
    const confirmCallback = (type: TAlertType) => {
        if (type == "OK") {
            try {
                setName(machineName.value, false);
            }
            catch (err) {
                console.warn(err);
            }
        }
    }
    const init = () => {
        machineName.setValue(name);
    }

    useEffect(init, [name]);

    return (<>
        <ConnectInternetMachineNameContainer>
            {
                isLoading ? <TextCenterBase>Loading...</TextCenterBase>
                    : <ConnectInternetMachineNameContainerWrapper>
                        <TextCenterBase>เปลี่ยนชื่อเครื่อง:</TextCenterBase>
                        <InputBase placeholder="ชื่อเครื่องไหม่" value={machineName.value} onChange={(e) => machineName.setValue(e.target.value)} />
                        <BtnPrimaryBase onClick={submit}>เปลี่ยน</BtnPrimaryBase>
                    </ConnectInternetMachineNameContainerWrapper>
            }
        </ConnectInternetMachineNameContainer>
    </>);
});

export type WifiMachine = {
    name: string;
    pass: string;
}

const ChangeWifiMachineNameComponent = memo(() => {
    const setAlertCallBack = useAlertStore(x => x.setCallBack);
    const setAlet = useAlertStore(x => x.setAlert);
    const wifiMachineName = useAutoValidate(new CValidation().MinLength(5, "ตัวอักษรขั้นต่ำ5ตัว").MaxLength(31, "ไม่เกิน31ตัวอักษร").MatchRegX("^[A-Za-z0-9]*$", "ตัวอักษรต้องเป็น a-z A-Z 0-9"));
    const password = useAutoValidate(new CValidation().MinLength(5, "ตัวอักษรขั้นต่ำ5ตัว").MaxLength(32, "ไม่เกิน20ตัวอักษร").MatchRegX("^[A-Za-z0-9&#@%\(\)\=\+\$]*$", "ตัวอักษรต้องเป็น a-z A-Z 0-9 &#@%()=+$"));

    const name = useIServerWifi(x => x.wifiServer.name);
    const pass = useIServerWifi(x => x.wifiServer.pass);
    const isLoading = useIServerWifi(x => x.isLoading);
    const setServerWifi = useIServerWifi(x => x.setServerWifi);

    const submit = () => {
        const alert: TAlert = {
            isshow: true,
            title: "คำเตือน",
            msg: "ถ้าเปลี่ยนแล้วจะหลุดจากwifiของเครื่องที่เชื่อมต่ออยู่",
            icon: "warn",
            isShowOkBtn: true,
            isShowDenieBtn: true,
            isShowCancleBtn: true,
            isUseTimer: false
        }
        if (wifiMachineName.isValid && password.isValid) {
            setAlertCallBack(confirmCallback);
        } else {
            alert.title = "เกิดข้อผิดพลาด";
            alert.icon = "warn";
            alert.msg = "กรุณากรอกข้อมูลให้ถูกต้อง";
            alert.isShowCancleBtn = false;
            alert.isShowDenieBtn = false;
        }

        setAlet(alert);
    }
    const confirmCallback = (type: TAlertType) => {
        if (type == "OK") {
            const newName: WifiMachine = {
                name: wifiMachineName.value,
                pass: password.value
            }
            setServerWifi(newName, false);
        }
    }

    const updateNamePass = () => {
        password.setValue(pass);
        wifiMachineName.setValue(name);
    }

    useEffect(updateNamePass, [pass, name]);

    return (<>
        <ConnectInternetMachineWifi>
            {
                isLoading ? <TextCenterBase>Loading...</TextCenterBase>
                    :
                    <>
                        <ConnectInternetMachineWifiWrapper>
                            <TextCenterBase>ชื่อwifiเครื่อง:</TextCenterBase>
                            <InputBase placeholder="machine wifi name" value={wifiMachineName.value} onChange={(e) => wifiMachineName.setValue(e.target.value)} />
                        </ConnectInternetMachineWifiWrapper>
                        <ErrorMsg>{wifiMachineName.error}</ErrorMsg>
                        <ConnectInternetMachineWifiWrapper>
                            <TextCenterBase>รหัสผ่าน:</TextCenterBase>
                            <InputBase placeholder="password" value={password.value} onChange={(e) => password.setValue(e.target.value)} />
                        </ConnectInternetMachineWifiWrapper>
                        <ErrorMsg>{password.error}</ErrorMsg>
                        <BtnPrimaryBase onClick={submit} >เปลี่ยน</BtnPrimaryBase>
                    </>
            }
        </ConnectInternetMachineWifi>
    </>);
});