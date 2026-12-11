import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Container } from "./App.styled"
import NavSide from "./ShareComponent/NavSide/NavSide"
import MainPage from "./Pages/MainPage/MainPage"
import LightPage from "./Pages/LightPage/LightPage"
//import { scan } from "react-scan"
import TempPage from "./Pages/TempPage/TempPage"
import SetTimePage from "./Pages/SetTimePage/SetTimePage"
import LoginPage from "./Pages/LoginPage/LoginPage"
import FilterPage from "./Pages/FilterPage/FilterPage"
import FeedProgramPage from "./Pages/FeedProgramPage/FeedProgramPage"
import ChangeWaterPage from "./Pages/ChangeWaterPage/ChangeWaterPage"
import ConnectInternetPage from "./Pages/ConnectInternetPage/ConnectInternetPage"
import ChangePasswordPage from "./Pages/ChangePasswordPage/ChangePasswordPage"
import UpdatePage from "./Pages/UpdatePage/UpdatePage"
import Alert from "./ShareComponent/Alert/Alert"
/*
if (typeof window !== 'undefined') {
  scan({
    enabled: true,
    //log: true, // logs render info to console (default: false)
  });
}*/

function App() {
  return (
    <>
      <Container>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/auth" element={<NavSide />}>
              <Route index element={<MainPage />} />
              <Route path="/auth/lightControl" element={<LightPage />} />
              <Route path="/auth/tempControl" element={<TempPage />} />
              <Route path="/auth/setTime" element={<SetTimePage />} />
              <Route path="/auth/filterControl" element={<FilterPage />} />
              <Route path="/auth/foodControl" element={<FeedProgramPage />} />
              <Route path="/auth/waterControl" element={<ChangeWaterPage />} />
              <Route path="/auth/wifiControl" element={<ConnectInternetPage />} />
              <Route path="/auth/update" element={<UpdatePage />} />
              <Route path="/auth/changePassword" element={<ChangePasswordPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Container>
      <Alert />
    </>
  )
}


export default App
