import { SiArduino, SiHtml5 } from "react-icons/si";
import { IConTextCenterBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { ChooseFileBtn, Errors, SubmitUploadFileBtn, UpdatePageAbout, UpdatePageContainer, UpdatePageForm, UpdatePageHeader, UpdatePageReset, UpdatePageTitle, UploadFileControlContainer } from "./UpdatePage.styled";
import { FaJs } from "react-icons/fa";
import { useAutoValidateType, type ICustomValidate } from "../../Hooks/useAutoValidate";
import type React from "react";
import { useRef } from "react";
import type { TAlert, TAlertType } from "../../ShareComponent/Alert/Alert";
import { useAlertStore } from "../../GlobalStateZustand/useAlert";


const validateFileBin = (file: File | null) => {
    const validate: ICustomValidate = {
        isValid: false,
        errors: []
    }
    if (!file?.name.endsWith(".ino.bin")) {
        validate.errors.push("ประเภทไฟล์ไม่ถูกต้อง");
    } else {
        validate.isValid = true;
    }
    return validate;
}
const validateFileHtml = (file: File | null) => {
    const validate: ICustomValidate = {
        isValid: false,
        errors: []
    }
    if (!file?.name.endsWith(".html")) {
        validate.errors.push("ประเภทไฟล์ไม่ถูกต้อง");
    } else {
        validate.isValid = true;
    }
    return validate;
}
const validateFileJS = (file: File | null) => {
    const validate: ICustomValidate = {
        isValid: false,
        errors: []
    }
    if (!file?.name.endsWith(".js")) {
        validate.errors.push("ประเภทไฟล์ไม่ถูกต้อง");
    } else {
        validate.isValid = true;
    }
    return validate;
}
export default function UpdatePage() {
    const setAlet = useAlertStore(x => x.setAlert);
    const setAletCallBack = useAlertStore(x => x.setCallBack);
    const binRef = useRef<HTMLInputElement | null>(null);
    const filebin = useAutoValidateType<File | null>(null, validateFileBin);
    const HtmlRef = useRef<HTMLInputElement | null>(null);
    const fileHtml = useAutoValidateType<File | null>(null, validateFileHtml);
    const JSRef = useRef<HTMLInputElement | null>(null);
    const fileJS = useAutoValidateType<File | null>(null, validateFileJS);

    const fileBinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length == 1) {
            const file = e.target.files[0];
            filebin.setValue(file);
        }
    }
    const fileHtmlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length == 1) {
            const file = e.target.files[0];
            fileHtml.setValue(file);
        }
    }
    const fileJsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length == 1) {
            const file = e.target.files[0];
            fileJS.setValue(file);
        }
    }
    const onUpdateSuccess = () => {
        setTimeout(() => window.location.href = "/", 1000);
    }
    const onUpdate = (type: TAlertType) => {
        if (type == "OK") {
            const alert: TAlert = {
                isshow: true,
                title: "กำลังอัพเดทระบบ",
                msg: "กรุณารอสักครู่ห้ามไม่ให้ไฟดับและปิดหน้าเว็บจนกว่าจะอัพเดทเสร็จ",
                icon: "danger",
                isShowOkBtn: false,
                isShowDenieBtn: false,
                isShowCancleBtn: false,
                isUseTimer: false
            };
            setAletCallBack(() => { });
            setAlet(alert);
            (async () => {
                try {
                    const form = new FormData();
                    if (filebin.value)
                        form.append("bin", filebin.value);
                    if (fileHtml.value)
                        form.append("html", fileHtml.value);
                    if (fileJS.value)
                        form.append("js", fileJS.value);
                    const res = await fetch(`/update`, { body: form, method: "post" });
                    const _up = await res.json();
                    console.warn(_up);

                } catch (ex) {
                    onUpdateSuccess();
                    console.log(ex)
                }
            })();
        }
    }

    const submit = async () => {
        const alert: TAlert = {
            isshow: true,
            title: "ต้องการอัพเดทระบบ",
            msg: "กรุณารอสักครู่ห้ามไม่ให้ไฟดับและปิดหน้าเว็บจนกว่าจะอัพเดทเสร็จ",
            icon: "warn",
            isShowOkBtn: true,
            isShowDenieBtn: false,
            isShowCancleBtn: true,
            isUseTimer: false
        };
        if (filebin.isValid && fileHtml.isValid && fileJS.isValid) {
            setAletCallBack(onUpdate);
        } else {
            alert.title = "ข้อมูลไม่ถูกต้อง";
            alert.icon = "question";
            alert.msg = "กรุุณาเลือกไฟล์ให้ถูกต้อง";
        }
        setAlet(alert);
    }

    return (
        <>
            <UpdatePageContainer>
                <UpdatePageHeader>
                    อัพเดทระบบ
                </UpdatePageHeader>
                <UpdatePageForm>
                    <UpdatePageTitle>
                        เลือกไฟล์อัพเดท
                    </UpdatePageTitle>
                    <UploadFileControlContainer>
                        <IConTextCenterBase><SiArduino /> ไฟล์.ino.bin:</IConTextCenterBase>
                        <TextCenterBase>{filebin.value?.name}</TextCenterBase>
                        <Errors>{filebin.error}</Errors>
                        <input type="file" accept=".bin" style={{ display: "none" }} ref={binRef} onChange={fileBinChange} />
                        <ChooseFileBtn onClick={() => binRef.current?.click()}>เลือก</ChooseFileBtn>
                    </UploadFileControlContainer>
                    <UploadFileControlContainer>
                        <IConTextCenterBase><SiHtml5 />ไฟล์.html:</IConTextCenterBase>
                        <TextCenterBase>{fileHtml.value?.name}</TextCenterBase>
                        <Errors>{fileHtml.error}</Errors>
                        <input type="file" accept=".html" ref={HtmlRef} style={{ display: "none" }} onChange={fileHtmlChange} />
                        <ChooseFileBtn onClick={() => HtmlRef.current?.click()}>เลือก</ChooseFileBtn>
                    </UploadFileControlContainer>
                    <UploadFileControlContainer>
                        <IConTextCenterBase><FaJs />ไฟล์.js:</IConTextCenterBase>
                        <TextCenterBase>{fileJS.value?.name}</TextCenterBase>
                        <Errors>{fileJS.error}</Errors>
                        <input type="file" accept=".js" ref={JSRef} style={{ display: "none" }} onChange={fileJsChange} />
                        <ChooseFileBtn onClick={() => JSRef.current?.click()}>เลือก</ChooseFileBtn>
                    </UploadFileControlContainer>
                    <SubmitUploadFileBtn onClick={submit}>
                        อัพเดท
                    </SubmitUploadFileBtn>

                </UpdatePageForm>

                <UpdatePageAbout>
                    <TextCenterBase>
                        software version:1
                    </TextCenterBase>
                    <TextCenterBase>
                        contac:a.anu_pong-5759@hotmail.com
                    </TextCenterBase>
                    <IConTextCenterBase>
                        youtube:<a href="#" target={"_blank"} >ZzlaserknightzZ</a>
                    </IConTextCenterBase>
                    <UpdatePageReset>คืนค่าเริ่มต้น</UpdatePageReset>
                </UpdatePageAbout>

            </UpdatePageContainer>
        </>
    )
}