import React from "react";
import { ThemeContext } from "../ThemeContextProvider";

export default function Current() {
  const { theme } = React.useContext(ThemeContext);
  return (
    <>
      <p>Current Theme - {theme}</p>
    </>
  );
}
