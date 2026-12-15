import React from "react";
import { ProfileContext } from "../ProfileContextProvider";

export default function Profile() {
  const { form, submit } = React.useContext(ProfileContext);
  return (
    <div
      style={{
        border: "1px solid black",
        display: "block",
        width: "75%",
        margin: "5px",
        backgroundColor: "yellow",
      }}
    >
      <div style={{ padding: "10px" }}>
        {submit ? (
          `Thank you for your submission!!`
        ) : (
          <>
            <p>Click on "Submit" once all details been provided and verified</p>
            <p>Please fill the form</p>
            <p></p>
            <p>
              First name - <span>{form.fname || "Not Provided"}</span>
            </p>
            <p>
              Last name - <span>{form.lname || "Not Provided"}</span>
            </p>
            <p>
              Email - <span>{form.email || "Not Provided"}</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
