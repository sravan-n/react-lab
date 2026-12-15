import React from "react";
import { ProfileContext } from "../ProfileContextProvider";

export default function Form() {
  const { form, setForm, setSubmit } = React.useContext(ProfileContext);
  const handleUpdate = (event) => {
    setSubmit(false);
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };
  return (
    <div
      style={{
        border: "1px solid black",
        display: "block",
        width: "75%",
        margin: "5px",
      }}
    >
      <div style={{ padding: "10px" }}>
        <label>First Name: </label>
        <input
          type="text"
          name="fname"
          value={form.fname}
          onChange={handleUpdate}
        />
        <br /> <br />
        <label>Last Name: </label>
        <input
          type="text"
          name="lname"
          value={form.lname}
          onChange={handleUpdate}
        />
        <br /> <br />
        <label>Email: </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleUpdate}
        />
      </div>
    </div>
  );
}
