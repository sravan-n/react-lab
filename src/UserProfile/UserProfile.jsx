// import React from 'react';
import Form from "./ui/Form";
import Profile from "./ui/Profile";
import Actions from "./ui/Actions";

export default function UserProfile() {
  return (
    <div
      style={{
        border: "1px solid black",
        display: "block",
        width: "50%",
        margin: "20px",
        padding: "10px"
      }}
    >
      <Form />
      <Profile />
      <Actions />
    </div>
  );
}
