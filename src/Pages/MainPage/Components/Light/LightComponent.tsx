import { MdOutlineLightMode } from "react-icons/md";
import { LightContainer, LightControlContainer, LightExample, LightHeader } from "./LightComponent.styled";
import React, { memo } from "react";
import { RangeInputBase, TextCenterBase } from "../../../../ShareComponent/Template/Template.styled";
import { useLightControl } from "../../../../GlobalStateZustand/useLinghtControl";

export type TLight = {
    red: number;
    green: number;
    blue: number;
    brightness: number;
}

export default memo(function LightComponent() {
    const light = useLightControl(x => x.light);
    const setLightvalue = useLightControl(x => x.setLightvalue);

    const redChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const state = { ...light };
        state.red = Number(e.target.value);
        setLightvalue(state,true);
    }
    const greenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const state = { ...light };
        state.green = Number(e.target.value);
        setLightvalue(state,true);
    }
    const blueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const state = { ...light };
        state.blue = Number(e.target.value);
        setLightvalue(state,true);
    }
    const brightnessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const state = { ...light };
        state.brightness = Number(e.target.value);
        setLightvalue(state,true);
    }

    return (
        <>
            <LightContainer>
                <LightHeader>
                    <MdOutlineLightMode /> ปรับแสง
                </LightHeader>
                <LightExample $bg={`rgb(${light.red},${light.green},${light.blue})`} $light={`0 0 ${light.brightness * 30}px rgb(${light.red},${light.green},${light.blue})`}>
                    สีตัวอย่าง
                </LightExample>
                <LightControlContainer>
                    <TextCenterBase>
                        แดง
                    </TextCenterBase>
                    <RangeInputBase min={0} max={255} step={1} value={light.red} onChange={redChange} />
                    <TextCenterBase>
                        {light.red}
                    </TextCenterBase>
                </LightControlContainer>
                <LightControlContainer>
                    <TextCenterBase>
                        เขียว
                    </TextCenterBase>
                    <RangeInputBase min={0} max={255} step={1} value={light.green} onChange={greenChange} />
                    <TextCenterBase>
                        {light.green}
                    </TextCenterBase>
                </LightControlContainer>
                <LightControlContainer>
                    <TextCenterBase>
                        น้ำเงิน
                    </TextCenterBase>
                    <RangeInputBase min={0} max={255} step={1} value={light.blue} onChange={blueChange} />
                    <TextCenterBase>
                        {light.blue}
                    </TextCenterBase>
                </LightControlContainer>
                <LightControlContainer>
                    <TextCenterBase>
                        ความสว่าง
                    </TextCenterBase>
                    <RangeInputBase min={0} max={1} step={0.1} value={light.brightness} onChange={brightnessChange} />
                    <TextCenterBase>
                        {Math.floor(light.brightness * 100)}%
                    </TextCenterBase>
                </LightControlContainer>
            </LightContainer>
        </>
    )
});