import React from "react";

import "./App.css";
import SimpleCounter from "./SimpleCounter";
import InputComponent from "./InputComponent";
import Form from "./Form";
import Theme from "./Theme/Theme";
import UserProfile from "./UserProfile/UserProfile";
import ProfileContextProvider from "./UserProfile/ProfileContextProvider";
import Counter from "./Counter/Counter";
import CounterContextProvider from "./Counter/CounterContextProvider";
import { Link, Route, Routes } from "react-router-dom";
function App() {
  return (
    <div style={{ padding: "20px" }}>
      <div>
        <Link style={{ padding: "5px" }} to="/">
          Simple Counter
        </Link>
        <Link style={{ padding: "5px" }} to="/form">
          Form
        </Link>
        <Link style={{ padding: "5px" }} to="/theme">
          React Hooks
        </Link>
        <Link style={{ padding: "5px" }} to="/userProfile">
          React Hooks / useContext - L2
        </Link>
        <Link style={{ padding: "5px" }} to="/counter">
          Counter - useReducer
        </Link>
      </div>
      {/*
      <InputComponent />
       */}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SimpleCounter /> <InputComponent />
            </>
          }
        ></Route>
        <Route path="/form" element={<Form />}></Route>
        <Route path="/theme" element={<Theme />}></Route>
        <Route
          path="/userProfile"
          element={
            <ProfileContextProvider>
              <UserProfile />
            </ProfileContextProvider>
          }
        ></Route>
        <Route
          path="/counter"
          element={
            <CounterContextProvider>
              <Counter />
            </CounterContextProvider>
          }
        ></Route>
      </Routes>
    </div>
  );
}

export default App;
