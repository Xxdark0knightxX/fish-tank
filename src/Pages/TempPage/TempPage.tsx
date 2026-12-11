import { memo, useState } from "react";
import { FishTypeBody, FishTypeBodyDetail, FishTypeBodySelectBtn, FishTypeContainer, FishTypeHeader, TempBody, TempChoose, TempChooseBody, TempContainer, TempControlExpand, TempControlExpandHeader, TempControlExpandHeaderText, TempControlInput, TempControlInputContainer, TempControlTemp, TempHeader } from "./TempPage.styled";
import SwitchButton from "../../ShareComponent/SwitchButton/SwitchButton";
import { TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { useControlTemp } from "../../GlobalStateZustand/useControlTemp";
import GraphTempComponent from "../MainPage/Components/Graph/GraphTemp/GraphTempComponent";
import { fishList } from "../../Data/FishType";

/**
 * ส่งกลับไปserver
 */
export interface ITemp {
    isOn: boolean;
    isPicking: boolean;//เลือกกำหนดเอง หรือเลือกโดยตามประเภทปลา
    pickingTempValue: number;
    chooseByType?: TFishType;
}
/**
 * เลือกโดยclient
 */
export type TFishType = {
    id: number;
    name: string;
    detail?: string;
    tempValue: number;//ค่าควบคุม
    min: number;//ตำ่เกิน แจ้งเตือน
    max: number;//สูงเกิน แจ้งเตือน
}

export default function TempPage() {
    const isOn = useControlTemp(x => x.temp.isOn);
    const isPicking = useControlTemp(x => x.temp.isPicking);
    const pickingTempValue = useControlTemp(x => x.temp.pickingTempValue);
    const chooseByType = useControlTemp(x => x.temp.chooseByType);
    const selectFishType = useControlTemp(x => x.selectFishType);
    const changeTemp = useControlTemp(x => x.changeTemp);
    const turnState = useControlTemp(x => x.turnState);
    const turnPicking = useControlTemp(x => x.turnPicking);

    return (
        <>
            <TempContainer>
                <TempHeader>
                    ตั้งค่าอุณภูมิ
                </TempHeader>
                <GraphTempComponent />
                <TempControlExpand $isShow={isOn}>
                    <TempControlExpandHeader>
                        <TempControlExpandHeaderText>
                            การควบคุมอุณภูมิ
                        </TempControlExpandHeaderText>
                        <SwitchButton isOpen={isOn} onClick={turnState} />
                    </TempControlExpandHeader>
                    <TempBody>
                        <TempControlTemp $isShow={isPicking}>
                            <TempChoose>
                                <SwitchButton isOpen={isPicking} onClick={turnPicking} />
                                <TextCenterBase>กำหนดเอง</TextCenterBase>
                            </TempChoose>
                            <TempChooseBody>
                                <TempControlInputContainer>
                                    <TextCenterBase>เลือกอุณภูมิ</TextCenterBase>
                                    <TempControlInput min={15} max={35} step={1} value={pickingTempValue} onChange={(e) => changeTemp(Number(e.target.value))} />
                                    <TextCenterBase>{pickingTempValue}C</TextCenterBase>
                                </TempControlInputContainer>
                            </TempChooseBody>
                        </TempControlTemp>
                        <TempControlTemp $isShow={!isPicking}>
                            <TempChoose>
                                <SwitchButton isOpen={!isPicking} onClick={turnPicking} />
                                <TextCenterBase>เลือกตามชนิดปลา</TextCenterBase>
                            </TempChoose>
                            <TempChooseBody>
                                <FishTypesComponent selectedId={chooseByType?.id} clickSelect={selectFishType} />
                            </TempChooseBody>
                        </TempControlTemp>
                    </TempBody>
                </TempControlExpand>

            </TempContainer>
        </>
    )
}

const FishTypesComponent = memo(({ selectedId, clickSelect }: { selectedId?: number; clickSelect: (type: TFishType) => void }) => {

    return (
        <>
            {
                fishList.map(x => <FishType key={x.id} selectedId={selectedId} type={x} select={clickSelect} />)
            }
        </>);
});

const FishType = ({ selectedId, type, select }: { selectedId?: number; type: TFishType; select: (type: TFishType) => void; }) => {
    const [isShowDetail, setIsShowDetail] = useState(false);
    const clickSelect = () => {
        select && select(type);
        setIsShowDetail(false);
    }
    return (
        <>
            <FishTypeContainer $isSelected={selectedId == type.id} $isShow={isShowDetail}>
                <FishTypeHeader onClick={() => setIsShowDetail(prev => !prev)}>
                  #{type.id}.  {type.name}
                </FishTypeHeader>
                <FishTypeBody>
                    <FishTypeBodyDetail>
                        {type.detail} 
                        <FishTypeBodySelectBtn onClick={clickSelect}>
                            เลือก
                        </FishTypeBodySelectBtn>
                    </FishTypeBodyDetail>
                </FishTypeBody>
            </FishTypeContainer>
        </>);
}