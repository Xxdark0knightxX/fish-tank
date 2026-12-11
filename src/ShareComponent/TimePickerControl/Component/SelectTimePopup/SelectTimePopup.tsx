
import { memo, useState } from 'react';
import { SelectTimePopupBox, SelectTimePopupBoxBody, SelectTimePopupBoxBodyHHContainer, SelectTimePopupBoxBodyItem, SelectTimePopupBoxBodyItemHeaderHH, SelectTimePopupBoxBodyItemHeaderMM, SelectTimePopupBoxBodyMMContainer, SelectTimePopupBoxFooter, SelectTimePopupBoxHeader,SelectTimePopupContainer } from './SelectTimePopup.styled';
import { BtnSuccessBase, BtnWarnBase } from '../../../Template/Template.styled';

type Props = {
    hour: number;
    min: number;
    close: () => void;
    save: (hour: number, min: number) => void;
}


export default memo(function SelectTimePopup({  hour, min, close, save }: Props) {

    const [hours, setHours] = useState(Array.from({ length: 24 }).map((_, i) => ({ hour: i, isSelected: i == hour })));
    const [minutes, setMinutes] = useState(Array.from({ length: 60 }).map((_, i) => ({ min: i, isSelected: i == min })));

    const clickSelectHour = (hour: number) => () => {
        setHours(prev => {
            const state = [...prev];
            return state.map(x => {
                x.isSelected = x.hour == hour;
                return x;
            });
        });
    }
    const clickSelectMinit = (min: number) => () => {
        setMinutes(prev => {
            const state = [...prev];
            return state.map(x => {
                x.isSelected = x.min == min;
                return x;
            });
        });
    }
    const clickSubmit = () => {
        const h = hours.find(x => x.isSelected)?.hour;
        const m = minutes.find(x => x.isSelected)?.min;
        if (h != undefined && m != undefined)
            save && save(h, m);
    }
    return (
        <>

            <SelectTimePopupContainer onClick={close} />
            <SelectTimePopupBox >
                <SelectTimePopupBoxHeader>
                    กรุณาเลือกเวลา
                </SelectTimePopupBoxHeader>
                <SelectTimePopupBoxBody>
                    <SelectTimePopupBoxBodyHHContainer>
                        <SelectTimePopupBoxBodyItemHeaderHH>
                            ชั่วโมง
                        </SelectTimePopupBoxBodyItemHeaderHH>
                        {
                            hours.map(x => <SelectTimePopupBoxBodyItem key={x.hour} $isSelected={x.isSelected} onClick={clickSelectHour(x.hour)}>{x.hour}</SelectTimePopupBoxBodyItem>)
                        }
                    </SelectTimePopupBoxBodyHHContainer>
                    <SelectTimePopupBoxBodyMMContainer>
                        <SelectTimePopupBoxBodyItemHeaderMM>
                            นาที
                        </SelectTimePopupBoxBodyItemHeaderMM>
                        {
                            minutes.map(x => <SelectTimePopupBoxBodyItem key={x.min} $isSelected={x.isSelected} onClick={clickSelectMinit(x.min)}>{x.min}</SelectTimePopupBoxBodyItem>)
                        }
                    </SelectTimePopupBoxBodyMMContainer>
                </SelectTimePopupBoxBody>
                <SelectTimePopupBoxFooter>
                    <BtnSuccessBase onClick={clickSubmit}>บันทึก</BtnSuccessBase>
                    <BtnWarnBase onClick={close}>ยกเลิก</BtnWarnBase>
                </SelectTimePopupBoxFooter>
                <span></span>
            </SelectTimePopupBox>

        </>
    )
});