import { FaSave } from "react-icons/fa";
import { AddFeedProgramBtn, FeedControlContainer, FeedPageContainerWrapper, FeedProgramContainer, FeedProgramHeader, SaveFeedProgramBtn } from "./FeedProgramPage.styled";
import { IoMdAdd } from "react-icons/io";
import type { ITime } from "../../ShareComponent/TimePickerControl/TimePickerControl";
import TimePickerControl from "../../ShareComponent/TimePickerControl/TimePickerControl";
import { SelectBase, TextCenterBase } from "../../ShareComponent/Template/Template.styled";
import { useFeedProgram } from "../../GlobalStateZustand/useFeedProgram";
import { CardFeedComponent } from "../MainPage/Components/Card/CardItemComponent";
import { useAlertStore } from "../../GlobalStateZustand/useAlert";
import type { TAlert } from "../../ShareComponent/Alert/Alert";


export interface IFeedProgram extends ITime {
  feedRound: number;
}

export default function FeedProgramPage() {

  const savePrograms = useFeedProgram(x => x.savePrograms);
  const addProgram = useFeedProgram(x => x.addProgram);

  const setAlert = useAlertStore(x => x.setAlert);
  const setCallBack = useAlertStore(x => x.setCallBack);

  const clickSaveProgram = () => {
    setCallBack(() => { });
    savePrograms();
    const alert: TAlert = {
      isshow: true,
      title: "บันทึกสำเร็จ",
      msg: "บันทึกเรียบร้อย",
      icon: "check",
      isShowOkBtn: true,
      isShowDenieBtn: false,
      isShowCancleBtn: false,
      isUseTimer: true,
      timer: 2000
    };
    setAlert(alert);
  }

  return (
    <>
      <FeedProgramContainer>
        <FeedProgramHeader>
          ตั้งเวลาให้อาหาร
        </FeedProgramHeader>
        <CardFeedComponent />
        <FeedProgramComponent />
        <AddFeedProgramBtn onClick={addProgram}>
          <IoMdAdd /> เพิ่มโปรแกรม
        </AddFeedProgramBtn>
        <SaveFeedProgramBtn onClick={clickSaveProgram}>
          <FaSave /> บันทึกโปรแกรม
        </SaveFeedProgramBtn>
      </FeedProgramContainer>
    </>
  )
}

const FeedProgramComponent = () => {
  const programs = useFeedProgram(x => x.programs);
  const changeFeedRound = useFeedProgram(x => x.changeFeedRound);
  const deleteProgram = useFeedProgram(x => x.deleteProgram);
  const changeTime = useFeedProgram(x => x.changeTime);
  return (<>
    <FeedPageContainerWrapper>
      {
        programs.length == 0 ? <TextCenterBase>กรุณาเพิ่มโปรแกรม</TextCenterBase>:programs.map(x =>
          <TimePickerControl
            key={x.id}
            time={x}
            changTime={changeTime}
            deleteProgram={deleteProgram}
            control={
              <FeedControlContainer>
                <TextCenterBase>
                  ให้อาหาร
                </TextCenterBase>
                <SelectBase value={x.feedRound} onChange={changeFeedRound(x.id)}>
                  {
                    Array.apply(null, Array(50)).map((_, i) => i + 1).map(x => <option key={x} value={x}>{x} รอบ</option>)
                  }
                </SelectBase>
              </FeedControlContainer>} />)
      }
    </FeedPageContainerWrapper>
  </>);
}