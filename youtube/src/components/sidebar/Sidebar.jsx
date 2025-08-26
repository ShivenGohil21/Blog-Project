import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./sidebar.css";
import { getProfile } from "../../api/client";

export default function Sidebar() {
  const [aboutText, setAboutText] = useState("");
  const [aboutImage, setAboutImage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    getProfile()
      .then((user) => {
        setAboutText(user?.aboutText || "");
        setAboutImage(user?.aboutImage || "");
      })
      .catch(() => {});
  }, []);

  return (
    <div className="sidebar">
      <div className="sidebarItem">
        <span className="sidebarTitle">ABOUT ME</span>
        {aboutImage ? (
          <img src={aboutImage} alt="about me" />
        ) : (
          <img src="https://via.placeholder.com/250x250?text=About+Me" alt="about me placeholder" />
        )}
        <p>{aboutText || "Update your About Me in Settings to show it here."}</p>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">CATEGORIES</span>
        <ul className="sidebarList">
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Life">
              Life
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Music">
              Music
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Sport">
              Sport
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Style">
              Style
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Tech">
              Tech
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Cinema">
              Cinema
            </Link>
          </li>
        </ul>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">FOLLOW US</span>
        <div className="sidebarSocial">
          <i className="sidebarIcon fab fa-facebook-square"></i>
          <i className="sidebarIcon fab fa-instagram-square"></i>
          <i className="sidebarIcon fab fa-pinterest-square"></i>
          <i className="sidebarIcon fab fa-twitter-square"></i>
        </div>
      </div>
    </div>
  );
}
