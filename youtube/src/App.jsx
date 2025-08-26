// // src/App.jsx
// import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
// import { useState, useEffect } from "react";

// import Topbar from "./components/topbar/Topbar";
// import Login from "./pages/login/Login";
// import Register from "./pages/register/Register";
// import HomePage from "./pages/homepage/Homepage";
// import Settings from "./pages/settings/Settings";
// import Write from "./pages/write/Write";

// function App() {
//   const [currentUser, setCurrentUser] = useState(null);

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser && storedUser !== "undefined") {
//       try {
//         setCurrentUser(JSON.parse(storedUser));
//       } catch (err) {
//         console.error("Invalid JSON in localStorage:", err);
//         localStorage.removeItem("user");
//       }
//     }
//   }, []);

//   return (
//     <Router>
//       {/* ✅ Always show Topbar */}
//       <Topbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

//       <Switch>
//         <Route path="/login">
//           {currentUser ? <Redirect to="/" /> : <Login setCurrentUser={setCurrentUser} />}
//         </Route>

//         <Route path="/register">
//           {currentUser ? <Redirect to="/" /> : <Register setCurrentUser={setCurrentUser} />}
//         </Route>

//         <Route path="/settings">
//           {currentUser ? <Settings /> : <Redirect to="/login" />}
//         </Route>

//         <Route path="/">
//           {currentUser ? <HomePage /> : <Redirect to="/login" />}
//         </Route>
//       </Switch>
//     </Router>
//   );
// }

// export default App;


// src/App.jsx
import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
import { useState, useEffect } from "react";

import Topbar from "./components/topbar/Topbar";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import HomePage from "./pages/homepage/Homepage";
import Settings from "./pages/settings/Settings";
import Write from "./pages/write/Write";
import Read from "./pages/read/Read";
function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Invalid JSON in localStorage:", err);
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setCurrentUser(null);
  };

  return (
    <Router>
      {/* ✅ Always show Topbar */}
      <Topbar currentUser={currentUser} onLogout={handleLogout} />

      <Switch>
        <Route path="/login">
          {currentUser ? <Redirect to="/" /> : <Login setCurrentUser={setCurrentUser} />}
        </Route>

        <Route path="/register">
          {currentUser ? <Redirect to="/" /> : <Register setCurrentUser={setCurrentUser} />}
        </Route>

        <Route path="/settings">
          {currentUser ? <Settings /> : <Redirect to="/login" />}
        </Route>

        {/* ✅ Write route (only for logged in users) */}
        <Route path="/write">
          {currentUser ? <Write /> : <Redirect to="/login" />}
        </Route>

        <Route path="/read/:postId">
          {currentUser ? <Read /> : <Redirect to="/login" />}
        </Route>

        <Route path="/">
          {currentUser ? <HomePage /> : <Redirect to="/login" />}
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
