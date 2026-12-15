import React from "react";
import { CounterContext } from "../CounterContextProvider";

export default function Actions() {
  const { dispatch } = React.useContext(CounterContext);

  const btnStyle = {
    padding: "5px",
    margin: "5px",
    backgroundColor: "#57B9FF",
  };

  return (
    <div>
      <button style={btnStyle} onClick={() => dispatch("add")}>
        Increment
      </button>
      <button style={btnStyle} onClick={() => dispatch("sub")}>
        Decrement
      </button>
      <button style={btnStyle} onClick={() => dispatch("reset")}>
        Reset
      </button>
    </div>
  );
}
