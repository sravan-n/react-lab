import React from "react";
import { CounterContext } from "../CounterContextProvider";

export default function View() {
  const { value } = React.useContext(CounterContext);
  return <div>Number - {value}</div>;
}
