import { IoMdAdd } from "react-icons/io";
import LightComponent from "../MainPage/Components/Light/LightComponent";
import { LightAddProgramBtn, LightControlContainer, LightPageContainer, LightPageContainerWrapper, LightPageHeader, LightSaveBtn } from "./LightPage.styled";
import { FaSave } from "react-icons/fa";
import TimePickerControl, { type ITime } from "../../ShareComponent/TimePickerControl/TimePickerControl";
import SwitchButton from "../../ShareComponent/SwitchButton/SwitchButton";
import { IConTextCenterBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { useLightControl } from "../../GlobalStateZustand/useLinghtControl";
import { useAlertStore } from "../../GlobalStateZustand/useAlert";
import type { TAlert } from "../../ShareComponent/Alert/Alert";


export interface ILightPrgramTimer extends ITime {
    isOpen: boolean; //สั่งเปิดหรือปิดไฟ 
}

export default function LightPage() {

    const addProgram = useLightControl(x => x.addProgram);
    const saveProgram = useLightControl(x => x.saveProgram);

    const setAlert = useAlertStore(x => x.setAlert);
    const setCallBack = useAlertStore(x => x.setCallBack);

    const clickSaveProgram = () => {
        setCallBack(() => { });
        saveProgram();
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
    return (
        <>
            <LightPageContainer>
                <LightPageHeader>
                    ตั้งค่าแสง
                </LightPageHeader>
                <LightComponent />
                <ProgramComponent />
                <LightAddProgramBtn onClick={addProgram()}>
                    <IoMdAdd /> เพิ่มโปรแกรม
                </LightAddProgramBtn>
                <LightSaveBtn onClick={clickSaveProgram}>
                    <FaSave /> บันทึกโปรแกรม
                </LightSaveBtn>
            </LightPageContainer>
        </>
    )
}

const ProgramComponent = () => {
    const programs = useLightControl(x => x.programs);
    const deleteProgram = useLightControl(x => x.deleteProgram);
    const changeTime = useLightControl(x => x.changeTime);
    const toggleOpend = useLightControl(x => x.toggleOpend);
    return (<>
        <LightPageContainerWrapper>
            {
                programs.length == 0 ? <TextCenterBase>กรุณาเพิ่มโปรแกรม</TextCenterBase>:programs.map(x =>
                    <TimePickerControl
                        key={x.id}
                        time={x}
                        changTime={changeTime}
                        deleteProgram={deleteProgram}
                        control={
                            <LightControlContainer>
                                <TextCenterBase>
                                    ให้ทำการ
                                </TextCenterBase>
                                <IConTextCenterBase>
                                    <SwitchButton
                                        isOpen={x.isOpen}
                                        onClick={toggleOpend(x.id)} />
                                </IConTextCenterBase>
                                <TextCenterBase>
                                    {
                                        x.isOpen ? "เปิดไฟ" : "ปิดไฟ"
                                    }
                                </TextCenterBase>
                            </LightControlContainer>} />)
            }
        </LightPageContainerWrapper>
    </>);
}