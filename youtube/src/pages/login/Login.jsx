// src/pages/login/Login.jsx
import { Link, useHistory } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../../api/client";
import "./login.css";

export default function Login({ setCurrentUser }) {
  const history = useHistory();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Submitting login with:", { name, password }); // 👀 Debug
      const data = await loginUser({ name, password });

      // Save user + token
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setCurrentUser(data);

      history.push("/"); // ✅ Go to HomePage
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="login">
      <form className="loginForm" onSubmit={handleSubmit}>
        <span className="loginTitle">Login</span>

        <label>Name</label>
        <input
          type="text"
          className="loginInput"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Password</label>
        <div className="passwordWrapper">
          <input
            type={showPassword ? "text" : "password"}
            className="loginInput"
            placeholder="Enter your password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="togglePassword"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            role="button"
          >
            <i className={`far ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </span>
        </div>

        <button className="loginButton" type="submit">
          Login
        </button>

        {error && <p className="error">{error}</p>}

        
      </form>
    </div>
  );
}
