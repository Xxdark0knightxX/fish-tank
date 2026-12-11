
import { CardChangeWaterComponent, CardCleanDayComponent, CardControlThisMechinComponent, CardFeedComponent, CardFillterWaterComponent, CardPHComponent, CardTempControlComponent, CardTimeComponent, CardUVLightComponent, CardWaterInComponent, CardWaterOutComponent, CardWifiStatusComponent } from "./Components/Card/CardItemComponent";
import GraphPhComponent from "./Components/Graph/GraphPh/GraphPhComponent";
import GraphTempComponent from "./Components/Graph/GraphTemp/GraphTempComponent";
import LightComponent from "./Components/Light/LightComponent";
import { MainPageContainer, MainPageContainerWrapperControl, MainPageHeader } from "./MainPage.styled";


export default function MainPage() {

  return (
    <>
      <MainPageContainer>
        <MainPageHeader>
          ควบคุมหลัก
        </MainPageHeader>
        <MainPageContainerWrapperControl>
          <CardControlThisMechinComponent />
          <CardTempControlComponent />
          <CardTimeComponent />
          <CardChangeWaterComponent />
          <CardFillterWaterComponent />
          <CardUVLightComponent />
          <CardWaterInComponent />
          <CardWaterOutComponent />
          <CardFeedComponent />
          <CardPHComponent />
          <CardCleanDayComponent />
          <CardWifiStatusComponent />
        </MainPageContainerWrapperControl>
        <LightComponent />
        <GraphTempComponent />
        <GraphPhComponent/>
      </MainPageContainer>
    </>
  )
}

