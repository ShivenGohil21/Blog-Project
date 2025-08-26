// // src/pages/register/Register.jsx
// import { Link, useHistory } from "react-router-dom";
// import { useState } from "react";
// import { registerUser } from "../../api/client";
// import "./register.css";

// export default function Register({ setCurrentUser }) {
//   const history = useHistory();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const data = await registerUser({ name, email, password });
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("user", JSON.stringify(data.user));
//       setCurrentUser(data.user);
//       history.push("/"); // ✅ Go to HomePage
//     } catch (err) {
//       setError(err.response?.data?.message || err.message);
//     }
//   };

//   return (
//     <div className="register">
//       <form className="registerForm" onSubmit={handleSubmit}>
//         <span className="registerTitle">Register</span>

//         <label>Name</label>
//         <input
//           type="text"
//           className="registerInput"
//           placeholder="Enter your name..."
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         <label>Email</label>
//         <input
//           type="email"
//           className="registerInput"
//           placeholder="Enter your email..."
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <label>Password</label>
//         <div className="passwordWrapper">
//           <input
//             type={showPassword ? "text" : "password"}
//             className="registerInput"
//             placeholder="Enter your password..."
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//           <span
//             className="togglePassword"
//             onClick={() => setShowPassword(!showPassword)}
//           >
//             {showPassword ? "🙈" : "👁️"}
//           </span>
//         </div>

//         <button className="registerButton" type="submit">
//           Register
//         </button>

//         {error && <p className="error">{error}</p>}

//         <p className="loginLink">
//           Already have an account? <Link to="/login">Login here</Link>
//         </p>
//       </form>
//     </div>
//   );
// }


// src/pages/register/Register.jsx
import { Link, useHistory } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../../api/client";
import "./register.css";

export default function Register({ setCurrentUser }) {
  const history = useHistory();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Registering:", { name, email, password }); // 👀 Debug
      const data = await registerUser({ name, email, password });

      // Save user + token
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setCurrentUser(data);

      history.push("/"); // ✅ Go to HomePage
    } catch (err) {
      console.error("Register failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="register">
      <form className="registerForm" onSubmit={handleSubmit}>
        <span className="registerTitle">Register</span>

        <label>Name</label>
        <input
          type="text"
          className="registerInput"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          className="registerInput"
          placeholder="Enter your email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <div className="passwordWrapper">
          <input
            type={showPassword ? "text" : "password"}
            className="registerInput"
            placeholder="Enter your password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="eyeLogo"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            role="button"
          >
            <i className={`far ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </span>
        </div>

        <button className="registerButton" type="submit">
          Register
        </button>

        {error && <p className="error">{error}</p>}

        
      </form>
    </div>
  );
}
