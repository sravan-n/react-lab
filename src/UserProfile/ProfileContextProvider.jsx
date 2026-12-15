import React from "react";

export const ProfileContext = React.createContext();

export default function ProfileContextProvider({ children }) {
  const [form, setForm] = React.useState({
    fname: "",
    lname: "",
    email: "",
  });

  const [submit, setSubmit] = React.useState(false);

  return (
    <ProfileContext.Provider value={{ form, setForm, submit, setSubmit }}>
      {children}
    </ProfileContext.Provider>
  );
}
