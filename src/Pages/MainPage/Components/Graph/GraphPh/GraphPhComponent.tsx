import React, { useState } from "react";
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
import {
  GraphBody,
  GraphContainer,
  GraphHeader,
  GraphHeaderButton,
  GraphHeaderText,
} from "./GraphPhComponent.styled";
import { useGraphPh } from "../../../../../GlobalStateZustand/useGraphPh";
import {
  IConTextCenterBase,
  SelectBase,
} from "../../../../../ShareComponent/Template/Template.styled";

/**
 * init fetch
 * websocket fetch every 5 minit
 */

export type TGraphPh = {
  time: string;
  ph: number;
};

export default function GraphPhComponent() {
  const graphPhsCurrent = useGraphPh((x) => x.graphPhsCurrent);
  const graphPhsToday = useGraphPh((x) => x.graphPhsToday);
  const showType = useGraphPh((x) => x.showType);
  const showGraphPhType = useGraphPh((x) => x.showGraphPhType);
  const [ishowGraph, setIsShowGraph] = useState(false);

  const changeType = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const type = e.target.value as "current" | "today";
    showGraphPhType(type);
  };

  return (
    <>
      <GraphContainer $isShow={ishowGraph}>
        <GraphHeader>
          <GraphHeaderText>
            <VscGraph /> กราฟPh
          </GraphHeaderText>
          <GraphHeaderButton onClick={() => setIsShowGraph((prev) => !prev)}>
            {ishowGraph ? "ซ่อน" : "ดู"}
          </GraphHeaderButton>
        </GraphHeader>
        <GraphBody>
          <IConTextCenterBase>
            เลือกเวลา &nbsp; &nbsp;
            <SelectBase
              style={{ height: "2rem" }}
              value={showType}
              onChange={changeType}
            >
              <option value={"current"}>ปัจจุบัน</option>
              <option value={"today"}>ทั้งวัน</option>
            </SelectBase>
          </IConTextCenterBase>

          <ResponsiveContainer width="100%" height={200}>
            <LineChart
              width={500}
              height={300}
              data={showType == "current" ? graphPhsCurrent : graphPhsToday}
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
                dataKey="ph"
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
