import React from "react";
import { ProfileContext } from "../ProfileContextProvider";

export default function Actions() {
  const btnStyle = {
    padding: "5px",
    margin: "5px",
    backgroundColor: "#57B9FF",
    hoover: "#90D5FF",
  };

  const { setForm, setSubmit } = React.useContext(ProfileContext);
  const handleSubmit = () => {
    setSubmit(true);
  };
  const handleReset = () => {
    setSubmit(false);
    setForm({
      fname: "",
      lname: "",
      email: "",
    });
  };

  return (
    <div>
      <button style={btnStyle} onClick={handleSubmit}>
        Submit
      </button>
      <button style={btnStyle} onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}
