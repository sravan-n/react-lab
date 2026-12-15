import React from "react";

export default function InputComponent() {
  const [text, setText] = React.useState("");
  const onTextUpdate = (event) => {
    setText(event.currentTarget.value);
  };
  const getText = () => <span> {text ? text : "No Test entered"}</span>;

  return (
    <>
      <input type="text" value={text} onChange={onTextUpdate}></input>
      <p>Entered text - {getText()}</p>
    </>
  );
}
