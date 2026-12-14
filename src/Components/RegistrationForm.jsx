import { useState } from "react";


function RegisterForm() {


  const initial = {
    name: "",
    email: "",
    password: "",
    course: "python",
    agree: false
  };


  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});


  function handleChange(e) {
    const { name, value, type, checked } = e.target;


    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  }


   // Validation Function
  function validate(values) {


    const err = {};


    if (!values.name.trim()) {
      err.name = "Name is required";
    }


    if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      err.email = "Enter a valid email";
    }


    if (values.password.length < 6) {
      err.password = "Minimum 6 characters";
    }


    if (!values.agree) {
      err.agree = "You must accept the terms";
    }


    return err;
  }


  // Submit Function
  function handleSubmit(e) {


    e.preventDefault();


    const err = validate(form);


    setErrors(err);


    if (Object.keys(err).length === 0) {
      alert("Registration Successful!");
      console.log(form);
    }
  }


  const errStyle = {
    color: "crimson",
    fontSize: "13px"
  };


  return (
    <div>
      <h2>Student Registration</h2>


      <form onSubmit={handleSubmit}>


        <input
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />


        {errors.name && <p style={errStyle}>{errors.name}</p>}


        <br />


        <input
          name="email"
          type="text"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />


        {errors.email && <p style={errStyle}>{errors.email}</p>}


        <br />


        <input
          name="password"
          type="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
        />


        {errors.password && <p style={errStyle}>{errors.password}</p>}


        <br />


        <select
          name="course"
          value={form.course}
          onChange={handleChange}
        >
          <option value="python">Python Full Stack</option>
          <option value="java">Java Full Stack</option>
          <option value="data">Data Science</option>
        </select>


        <br /><br />


        <label>
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />
          I accept the terms
        </label>


        {errors.agree && <p style={errStyle}>{errors.agree}</p>}


        <br />


        <button type="submit">Register</button>


      </form>
    </div>
  );
}


export default RegisterForm;
