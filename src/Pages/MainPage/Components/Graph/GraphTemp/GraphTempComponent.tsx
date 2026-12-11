import React, { useState } from "react";
import {
  GraphBody,
  GraphContainer,
  GraphHeader,
  GraphHeaderButton,
  GraphHeaderText,
} from "./GraphTempComponent.styled";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { VscGraph } from "react-icons/vsc";
import { useGraphTemp } from "../../../../../GlobalStateZustand/useGraphTemp";
import {
  IConTextCenterBase,
  SelectBase,
} from "../../../../../ShareComponent/Template/Template.styled";

/**
 * init fetch
 * websocket fetch every 5 minit
 */

export type TGraphTemp = {
  time: string;
  temp: number;
};

export default function GraphTempComponent() {
  const graphTempsCurrent = useGraphTemp((x) => x.graphTempsCurrent);
  const graphTempsToday = useGraphTemp((x) => x.graphTempsToday);
  const showType = useGraphTemp((x) => x.showType);
  const showGraphTempsType = useGraphTemp((x) => x.showGraphTempsType);
  const [ishowGraph, setIsShowGraph] = useState(false);

  const changeType = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const type = e.target.value as "current" | "today";
    showGraphTempsType(type);
  };
  
  return (
    <>
      <GraphContainer $isShow={ishowGraph}>
        <GraphHeader>
          <GraphHeaderText>
            <VscGraph /> กราฟอุณภูมิ
          </GraphHeaderText>
          <GraphHeaderButton onClick={() => setIsShowGraph((prev) => !prev)}>
            {ishowGraph ? "ซ่อน" : "ดู"}
          </GraphHeaderButton>
        </GraphHeader>
        <GraphBody>
          <IConTextCenterBase>
            เลือกเวลา &nbsp; &nbsp;
            <SelectBase style={{ height: "2rem" }} value={showType} onChange={changeType}>
              <option value={"current"}>ปัจจุบัน</option>
              <option value={"today"}>ทั้งวัน</option>
            </SelectBase>
          </IConTextCenterBase>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart
              width={500}
              height={300}
              data={showType == "current" ? graphTempsCurrent : graphTempsToday}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke="white" />
              <YAxis stroke="white" />
              <Tooltip />
              <Line
                connectNulls
                type="monotone"
                dataKey="temp"
                stroke="#23dfec"
                fill="#7df1ec"
              />
            </LineChart>
          </ResponsiveContainer>
        </GraphBody>
      </GraphContainer>
    </>
  );
}
