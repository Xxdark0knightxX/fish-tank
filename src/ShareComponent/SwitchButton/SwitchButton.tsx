
import { SwitchButtonContainer, SwitchButtonDot } from './SwitchButton.styled';
type Props = {
    isOpen: boolean;
    onClick: () => void;
}

export default function SwitchButton({ isOpen ,onClick}: Props) {
    
    return (
        <>
            <SwitchButtonContainer $isOn={isOpen} onClick={onClick}>
                <SwitchButtonDot>
                    {isOpen ? "เปิด" : "ปิด"}
                </SwitchButtonDot>
            </SwitchButtonContainer>
        </>
    )
}