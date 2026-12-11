import { useEffect } from "react";
import { CValidation, useAutoValidate } from "../../Hooks/useAutoValidate";
import { BtnPrimaryBase, InputBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { ChangePasswordPageContainer, ChangePasswordPageContainerForm, ChangePasswordPageContainerFormHeader, ChangePasswordPageForm, ChangePasswordPageFormLabel, ChangePasswordPageFormLabelError, ChangePasswordPageHeader } from "./ChangePasswordPage.styled";
import type { TAlert, TAlertType } from "../../ShareComponent/Alert/Alert";
import { useAlertStore } from "../../GlobalStateZustand/useAlert";
import { useChangePassword } from "../../GlobalStateZustand/useChangePassword";

export type TChangePass = {
    pass: string;
    user: string;
}

export default function ChangePasswordPage() {
    const setAlert = useAlertStore(x => x.setAlert);
    const setCallBackAlert = useAlertStore(x => x.setCallBack);
    const userName = useAutoValidate(new CValidation().MinLength(6, "ขั้นต่ำ 6 ตัวอักษร").MatchRegX("^[a-zA-Z0-9@_#%&]*$", "ตัวอักษรที่รองรับ A-Z a-z 0-9 @_#%&"));
    const password = useAutoValidate(new CValidation().MinLength(6, "ขั้นต่ำ 6 ตัวอักษร").MatchRegX("^[a-zA-Z0-9@_#%&]*$", "ตัวอักษรที่รองรับ A-Z a-z 0-9 @_#%&"));
    const confirmPassword = useAutoValidate(new CValidation().MinLength(6, "ขั้นต่ำ 6 ตัวอักษร").MatchRegX("^[a-zA-Z0-9@_#%&]*$", "ตัวอักษรที่รองรับ A-Z a-z 0-9 @_#%&"));

    const sendNewUserPassToserver = useChangePassword(x => x.sendNewUserPassToserver);
    const isChanged = useChangePassword(x => x.isChanged);
    const isLoading = useChangePassword(x => x.isLoading);

    const confirm = (type: TAlertType) => {
        if (type == "OK") {
            const changePass: TChangePass = {
                pass: password.value,
                user: userName.value
            }
            sendNewUserPassToserver(changePass);
            setCallBackAlert(() => { });
        }
    }
    const submitChange = async () => {
        const alert: TAlert = {
            isshow: true,
            title: "เกิดข้อผิดพลาด",
            msg: "ข้อมูลไม่ถูกต้อง",
            icon: "danger",
            isShowOkBtn: true,
            isShowDenieBtn: true,
            isShowCancleBtn: false,
            isUseTimer: false
        }
        if (userName.isValid && password.isValid && confirmPassword.isValid) {
            setCallBackAlert(confirm);
            alert.title="ต้องการเปลี่ยนรหัส login";
            alert.msg = "เมื่อลอกอินครั้งต่อไปจะใช้รหัสไหม่นี้";
        } else {
            setCallBackAlert(() => { });
        }
        setAlert(alert);
    }

    const checkPass = () => {
        if (password.value !== confirmPassword.value) {
            confirmPassword.pushError("รหัสผ่านกับยืนยันรหัสผ่านไม่ตรงกัน");
        } else {
            confirmPassword.clearError();
        }
    }

    const checkSended = () => {
        if (isChanged) {
            const alert: TAlert = {
                isshow: true,
                title: "ส่งข้อมูลเรียบร้อย",
                msg: "บันทึกข้อมูลสำเร็จ",
                icon: "check",
                isShowOkBtn: true,
                isShowDenieBtn: false,
                isShowCancleBtn: false,
                isUseTimer: false
            }
            setAlert(alert);
        }
    }
    useEffect(checkPass, [password.value, confirmPassword.value]);
    useEffect(checkSended, [isChanged]);

    return (
        <>
            <ChangePasswordPageContainer>
                <ChangePasswordPageHeader>
                    รีเซ็ตพาสเวิร์ดและผู้ใช้งาน
                </ChangePasswordPageHeader>
                <ChangePasswordPageContainerForm>
                    {
                        isLoading ? <TextCenterBase>Loading...</TextCenterBase>
                            : <ChangePasswordPageForm>
                                <ChangePasswordPageContainerFormHeader>
                                    ชื่อผู้ใช้งานและรหัสผ่านไหม่
                                </ChangePasswordPageContainerFormHeader>
                                <div></div>

                                <ChangePasswordPageFormLabel>
                                    ชื่อผู้ใช้งานไหม่
                                </ChangePasswordPageFormLabel>
                                <InputBase placeholder="ชื่อผู้ใช้งานไหม่" value={userName.value} onChange={(e) => userName.setValue(e.target.value)} />
                                <ChangePasswordPageFormLabelError>
                                    {userName.error}
                                </ChangePasswordPageFormLabelError>

                                <ChangePasswordPageFormLabel>
                                    รหัสผ่านไหม่
                                </ChangePasswordPageFormLabel>
                                <InputBase placeholder="รหัสผ่านไหม่" value={password.value} onChange={(e) => password.setValue(e.target.value)} />
                                <ChangePasswordPageFormLabelError>
                                    {password.error}
                                </ChangePasswordPageFormLabelError>

                                <ChangePasswordPageFormLabel>
                                    ยืนยันรหัสผ่านไหม่
                                </ChangePasswordPageFormLabel>
                                <InputBase placeholder="ยืนยันรหัสผ่านไหม่" value={confirmPassword.value} onChange={(e) => confirmPassword.setValue(e.target.value)} />
                                <ChangePasswordPageFormLabelError>
                                    {confirmPassword.error}
                                </ChangePasswordPageFormLabelError>
                                <div></div>
                                <BtnPrimaryBase onClick={submitChange}>เปลี่ยน</BtnPrimaryBase>
                                <div></div>
                            </ChangePasswordPageForm>
                    }
                </ChangePasswordPageContainerForm>
            </ChangePasswordPageContainer>
        </>
    )
}