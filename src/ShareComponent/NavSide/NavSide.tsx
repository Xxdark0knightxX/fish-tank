import { memo, useEffect, useState } from "react";
import { NavContainer, NavContainerButton, NavContainerCloseButton, NavContainerLogoutButton, NavContainerWrapper, NavSideBody, NavSideBodyCloseAllNotiBtn, NavSideHeader, NavSideHeaderBtn, NotificationBtnContainer, NotificationContainer, NotificationDetail, NotificationDetailWrapper, NotificationHeader, NotificationHeaderIcon, NotificationHeaderTitle, NotificationMenu, NotificationMenuIcon, NotificationMenuText, NotificationMenuWrapper } from "./NavSide.styled";
import { IoIosArrowBack, IoIosWarning } from "react-icons/io";
import { MdDangerous } from "react-icons/md";
import { Outlet } from "react-router-dom";
import { ImBrightnessContrast } from "react-icons/im";
import { FaCheckCircle, FaHome, FaInfoCircle, FaSignOutAlt, FaTemperatureLow, FaTimes, FaWater, FaWifi } from "react-icons/fa";
import { GiTimeBomb } from "react-icons/gi";
import { IoFilterSharp } from "react-icons/io5";
import { FaBowlFood } from "react-icons/fa6";
import { GrUpdate } from "react-icons/gr";
import { PiPasswordBold } from "react-icons/pi";
import WebSocketMain from "../../GlobalStateZustand/WebSocketMain";
import { BtnDangerBase, BtnPrimaryBase } from "../Template/Template.styled";
import { useNotification } from "../../GlobalStateZustand/useNotification";
import type { TAlert } from "../Alert/Alert";
import { useAlertStore } from "../../GlobalStateZustand/useAlert";

export default function NavSide() {
    const [isShowNav, setIsShowNav] = useState(false);
    const [isShowNoti, setIsShowNoti] = useState(true);
    const clickedLink = () => setIsShowNav(prev => !prev);
    return (
        <>
            <WebSocketMain>
                <Outlet />
                <NavContainer $isShow={isShowNav}>
                    <NavContainerWrapper>
                        <NavSideHeader>
                            <NavSideHeaderBtn $isActive={!isShowNoti} onClick={() => setIsShowNoti(prev => !prev)}>
                                เมนู
                            </NavSideHeaderBtn>
                            <NavSideHeaderBtn $isActive={isShowNoti} onClick={() => setIsShowNoti(prev => !prev)}>
                                <NotiCountComponent />
                            </NavSideHeaderBtn>
                        </NavSideHeader>
                        <NavSideBody>
                            {
                                isShowNoti ? <AllNotificationComponent /> : <NavMenuComponent clicked={clickedLink} />
                            }
                        </NavSideBody>
                        <NavContainerLogoutButton>
                            <FaSignOutAlt style={{ marginTop: "0.3rem" }} /> ออกจากระบบ
                        </NavContainerLogoutButton>
                        <NavContainerCloseButton onClick={() => setIsShowNav(prev => !prev)}>
                            <FaTimes />  ปิด
                        </NavContainerCloseButton>
                    </NavContainerWrapper>
                    <NavContainerButton onClick={() => setIsShowNav(prev => !prev)}>
                        <IoIosArrowBack />
                    </NavContainerButton>
                </NavContainer>
            </WebSocketMain>
        </>
    )
}

const NotiCountComponent = memo(() => {
    const notis = useNotification(x => x.notis);
    return (<> <span style={{ color: "red" }}>{notis.length}</span>  การแจ้งเตือน</>);
});

const AllNotificationComponent = () => {
    const notis = useNotification(x => x.notis);
    const setCallbackShowNewNotification = useNotification(x => x.setCallbackShowNewNotification);
    const clearNotification = useNotification(x => x.clearNotification);

    const setAlert = useAlertStore(x => x.setAlert);
    const setCallBackAlert = useAlertStore(x => x.setCallBack);

    const initshowNoti = () => {
        const showNoti = (notis: Noti) => {
            const alert: TAlert = {
                isshow: true,
                title: notis.title,
                msg: notis.detail,
                icon: notis.type,
                isShowOkBtn: true,
                isShowDenieBtn: false,
                isShowCancleBtn: false,
                isUseTimer: false
            }
            setCallBackAlert(() => { });
            setAlert(alert);
        }
        setCallbackShowNewNotification(showNoti);
    }
    useEffect(initshowNoti, []);

    return (<>
        <NavSideBodyCloseAllNotiBtn onClick={clearNotification}>
            ลบการแจ้งเตือนทั้งหมด
        </NavSideBodyCloseAllNotiBtn>
        {
            notis.map((x, i) => <NotificationComponent key={i} dateTime={x.dateTime} type={x.type} title={x.title} detail={x.detail} />)
        }
    </>);
}

export type Noti = {
    type: "warn" | "question" | "danger" | "check";
    dateTime: string;
    title: string;
    detail: string;
}

const NotificationComponent = ({ type, title, dateTime, detail }: Noti) => {
    const [isShowDetail, setIshowDetail] = useState(false);
    const deleleteNotification = useNotification(x => x.deleleteNotification);

    return (
        <NotificationContainer $isShow={isShowDetail} >
            <NotificationHeader onClick={() => setIshowDetail(prev => !prev)}>
                <NotificationHeaderIcon $type={type}>
                    {
                        type == "danger" ? <MdDangerous /> : null
                    }
                    {
                        type == "warn" ? <IoIosWarning /> : null
                    }
                    {
                        type == "question" ? <FaInfoCircle /> : null
                    }
                    {
                        type == "check" ? <FaCheckCircle /> : null
                    }
                </NotificationHeaderIcon>
                <NotificationHeaderTitle>
                    {dateTime}  &nbsp; {title}
                </NotificationHeaderTitle>
            </NotificationHeader>
            <NotificationDetail>
                <NotificationDetailWrapper>
                    {
                        detail
                    }
                </NotificationDetailWrapper>
                <NotificationBtnContainer>
                    <BtnPrimaryBase onClick={() => setIshowDetail(prev => !prev)}>
                        ซ่อน
                    </BtnPrimaryBase>
                    <BtnDangerBase onClick={deleleteNotification(dateTime)}>
                        ลบ
                    </BtnDangerBase>
                </NotificationBtnContainer>
            </NotificationDetail>
        </NotificationContainer>);
}

const menus = [
    { icon: <FaHome />, name: "หน้าหลัก", route: "/auth", isEnd: true },
    { icon: <ImBrightnessContrast />, name: "ปรับแสง", route: "/auth/lightControl", isEnd: false },
    { icon: <FaTemperatureLow />, name: "ควบคุมอุณภูมิ", route: "/auth/tempControl", isEnd: false },
    { icon: <GiTimeBomb />, name: "ตั้งค่าเวลา", route: "/auth/setTime", isEnd: false },
    { icon: <IoFilterSharp />, name: "ตั้งค่าระบบกรอง", route: "/auth/filterControl", isEnd: false },
    { icon: <FaBowlFood />, name: "ระบบให้อาหาร", route: "/auth/foodControl", isEnd: false },
    { icon: <FaWater />, name: "ระบบควลคุมการเปลี่ยนน้ำ", route: "/auth/waterControl", isEnd: false },
    { icon: <FaWifi />, name: "การเชื่อมต่ออินเทอร์เน็ต", route: "/auth/wifiControl", isEnd: false },
    { icon: <PiPasswordBold />, name: "เปลี่ยนรหัสผ่าน", route: "/auth/changePassword", isEnd: false },
    { icon: <GrUpdate />, name: "อัพเดทระบบ", route: "/auth/update", isEnd: false },
];

const NavMenuComponent = ({ clicked }: { clicked: () => void; }) => {
    const [menu, _] = useState(menus);

    return (
        <NotificationMenuWrapper>
            {
                menu.map((x, i) =>
                    <NotificationMenu key={i} to={x.route} end={x.isEnd} onClick={clicked}>
                        <NotificationMenuIcon>
                            {
                                x.icon
                            }
                        </NotificationMenuIcon>
                        <NotificationMenuText>
                            {x.name}
                        </NotificationMenuText>
                    </NotificationMenu>)
            }
        </NotificationMenuWrapper>);
}