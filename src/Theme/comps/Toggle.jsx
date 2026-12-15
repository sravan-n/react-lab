import React from "react";
import { ThemeContext } from "../ThemeContextProvider";

export default function Toggle() {
  const { theme, setTheme } = React.useContext(ThemeContext);
  const toggleTheme = () => {
    if (theme === "DARK") {
      setTheme("LIGHT");
    } else {
      setTheme("DARK");
    }
  };
  return (
    <>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </>
  );
}
