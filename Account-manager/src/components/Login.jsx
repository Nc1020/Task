import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("registeredUser"));

    if (user && user.email === email && user.password === password) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/profile");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="col-md-6 mx-auto card p-4 shadow">
      <h3 className="text-center">Login</h3>
      <form onSubmit={login}>
        <input className="form-control mb-3" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="form-control mb-3" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button className="btn btn-success w-100">Login</button>
      </form>
    </div>
  );
}

export default Login;
