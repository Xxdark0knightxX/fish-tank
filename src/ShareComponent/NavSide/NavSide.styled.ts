import { NavLink } from "react-router-dom";
import styled, { css } from "styled-components";
import { BtnDangerBase, BtnWarnBase } from "../Template/Template.styled";

export const NavContainer = styled.div<{ $isShow: boolean }>`
  position: fixed;
  top: 0;
  left: 100%;
  height: 100vh;
  width: clamp(200px, 350px, calc(100% - 4rem)) !important;
  transition: all 1s;
  display: grid;
  background: #262626;
  z-index: 200;
  ${({ $isShow }) =>
    $isShow
      ? css`
          transform: translate(-100%, 0);
        `
      : css`
          transform: translate(0, 0);
        `}
`;

export const NavContainerButton = styled.div`
  position: fixed;
  bottom: 0;
  left: -2rem;
  width: 2rem;
  height: 2.5rem;
  background: #6846fd;
  color: white;
  border-radius: 10px 0 0 10px;

  display: grid;
  place-items: center;
  font-size: 1.5rem;
  font-weight: 900;
`;

export const NavContainerCloseButton = styled(BtnDangerBase)`
  user-select: none;
  font-size: 1.3rem;
  font-weight: 900;
`;

export const NavContainerLogoutButton = styled(BtnWarnBase)`
  user-select: none;
  font-size: 1.3rem;
  font-weight: 900;
`;

export const NavContainerWrapper = styled.div`
  display: grid;
  grid-template-rows: 2rem calc(100dvh - 2rem - 2rem - 4px - 2rem) 2rem 2rem;
  gap: 2px;
`;

export const NavSideHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
`;

export const NavSideHeaderBtn = styled.div<{ $isActive: boolean }>`
  display: inline-flex;
  place-content: center;
  font-size: 1.3rem;
  font-weight: 900;
  user-select: none;
  border-radius: 5px;
  margin: 1px;
  background: gray;
  color: white;
  ${({ $isActive }) =>
    $isActive
      ? css`
          border-bottom: 2px solid lime;
          color: lime;
        `
      : css`
          border-bottom: 2px solid gray;
        `}
`;

export const NavSideBody = styled.div`
  overflow-y: scroll;
  padding: 5px;
`;

export const NavSideBodyCloseAllNotiBtn = styled(BtnDangerBase)`
  height: 2rem;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

export const NotificationContainer = styled.div<{ $isShow: boolean }>`
  display: grid;
  grid-template-rows: 2rem ${({ $isShow }) => ($isShow ? "1fr" : "0fr")};
  margin: 3px 0;
  transition: all 1s;
  background: gray;
  color: white;
  border-radius: 16px;
  z-index: -1;
  & > * {
    border-radius: 10px;
  }
`;

export const NotificationHeader = styled.div`
  display: grid;
  grid-template-columns: 2rem calc(100% - 2rem);
`;

export const NotificationHeaderIcon = styled.div<{
  $type: "warn" | "question" | "danger" | "check";
}>`
  display: grid;
  place-items: center;
  font-size: 1.5rem;
  ${({ $type }) => {
    switch ($type) {
      case "danger":
        return css`
          color: red;
        `;
      case "warn":
        return css`
          color: orange;
        `;
      case "question":
        return css`
          color: aqua;
        `;
      case "check":
        return css`
          color: lime;
        `;
    }
  }}
`;

export const NotificationHeaderTitle = styled.div`
  padding: 7px 0;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  user-select: none;
`;

export const NotificationDetail = styled.div`
  overflow: hidden;
`;

export const NotificationBtnContainer = styled.div`
  height: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
  margin: 5px;
`;

export const NotificationDetailWrapper = styled.div`
  padding: 5px;
  font-size: 0.8rem;
`;

export const NotificationMenuWrapper = styled.div`
  padding-top: 10px;
`;

export const NotificationMenu = styled(NavLink)`
  text-decoration: none;
  display: grid;
  grid-template-columns: 2rem calc(100% - 2rem);
  height: 2rem;
  margin: 1px;
  border-radius: 16px;
  & > * {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  background: gray;
  color: white;
  &.active {
    background: aqua;
    & > * {
      color: black;
    }
  }
`;

export const NotificationMenuIcon = styled.div`
  display: grid;
  place-items: center;
  font-size: 1.5rem;
`;

export const NotificationMenuText = styled.div`
  padding: 7px 0;
`;
