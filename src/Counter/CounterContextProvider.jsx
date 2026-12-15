import React from "react";

export const CounterContext = React.createContext();

export default function CounterContextProvider({ children }) {
  function reducer(value, action) {
    switch (action) {
      case "add":
        return ++value;
      case "sub":
        return --value;
        case "reset":
        return 0;
      default:
        return value;
    }
  }
  const [value, dispatch] = React.useReducer(reducer, 0);
  return (
    <CounterContext.Provider value={{ value, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
}
