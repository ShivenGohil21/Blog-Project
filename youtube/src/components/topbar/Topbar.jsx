// src/components/topbar/Topbar.jsx
import { Link, useHistory } from "react-router-dom";
import "./topbar.css";

export default function Topbar({ currentUser, onLogout }) {
  const history = useHistory();

  const handleLogout = () => {
    onLogout(); // clears localStorage + state
    history.push("/login"); // redirect to login
  };

  return (
    <div className="top">
      <div className="topLeft">
        <i className="topIcon fab fa-facebook-square"></i>
        <i className="topIcon fab fa-instagram-square"></i>
        <i className="topIcon fab fa-pinterest-square"></i>
        <i className="topIcon fab fa-twitter-square"></i>
      </div>

      {currentUser && (
        <div className="topCenter">
          <ul className="topList">
            <li className="topListItem">
              <Link className="link" to="/">
                HOME
              </Link>
            </li>
            <li className="topListItem">
              <Link className="link" to="/">
                READ
              </Link>
            </li>

            {/* ✅ Clicking WRITE goes to /write */}
            <li className="topListItem">
              <Link className="link" to="/write">
                WRITE
              </Link>
            </li>

            <li className="topListItem" onClick={handleLogout}>
              LOGOUT
            </li>
          </ul>
        </div>
      )}

      <div className="topRight">
        {currentUser ? (
          <Link className="link" to="/settings">
            <span className="topListItem">SETTINGS</span>
          </Link>
        ) : (
          <ul className="topList">
            <li className="topListItem">
              <Link className="link" to="/login">
                LOGIN
              </Link>
            </li>
            <li className="topListItem">
              <Link className="link" to="/register">
                REGISTER
              </Link>
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}
