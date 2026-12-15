import React from "react";

export const ThemeContext = React.createContext();

export default function ThemeContextProvider({children}) {
  const [theme, setTheme] = React.useState("DARK");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
