import React from "react";

export default function Form() {
  const divStyle = {
    border: "1px solid black",
    margin: "1%",
    width: "30%",
  };

  const [form, setForm] = React.useState({
    fname: "",
    lname: "",
    email: "",
  });

  const onValueChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };
  const getName = () => {
    if (form.fname && form.lname) {
      return (
        <p>
          Hello {form.fname}, {form.lname} !!
        </p>
      );
    } else if (form.fname) {
      return <p>Hello {form.fname} !!</p>;
    } else if (form.lname) {
      return <p>Hello {form.lname} !!</p>;
    } else {
      return <p>Please Enter Name !!</p>;
    }
  };

  return (
    <div style={divStyle}>
      <div style={{ margin: "2%" }}>
        <label>First Name : </label>
        <input
          type="text"
          name="fname"
          value={form.fname}
          onChange={onValueChange}
        ></input>
        <br /> <br />
        <label>Second Name : </label>
        <input
          type="text"
          name="lname"
          value={form.lname}
          onChange={onValueChange}
        ></input>
        <br /> <br />
        <label>Email : </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onValueChange}
        ></input>
        <br />
      </div>

      <div style={{ margin: "2%" }}>
        {getName()}
        <p>
          {form.email
            ? `Your email is - ${form.email}`
            : `Please enter email !!`}
        </p>
      </div>
    </div>
  );
}
