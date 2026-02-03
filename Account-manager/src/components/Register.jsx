import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const register = (e) => {
    e.preventDefault();
    localStorage.setItem("registeredUser", JSON.stringify(user));
    alert("Registration successful");
    navigate("/login");
  };

  return (
    <div className="col-md-6 mx-auto card p-4 shadow">
      <h3 className="text-center">Register</h3>
      <form onSubmit={register}>
        <input className="form-control mb-3" name="name" placeholder="Name" onChange={handleChange} />
        <input className="form-control mb-3" name="email" placeholder="Email" onChange={handleChange} />
        <input type="password" className="form-control mb-3" name="password" placeholder="Password" onChange={handleChange} />
        <button className="btn btn-primary w-100">Register</button>
      </form>
    </div>
  );
}

export default Register;
