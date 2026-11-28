import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import "../styles/Header.css";

function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const { user } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  async function handleLogout() {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  const pageTitles = {
    "/": "Dashboard",
    "/projects": "Projects",
    "/tasks": "My Tasks",
    "/settings": "Settings",
  };

  const pageTitle = pathname.startsWith("/projects/")
    ? "Project Details"
    : pageTitles[pathname] || "TaskFlow";

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";

  const initial = displayName.trim().charAt(0).toUpperCase();

  return (
    <header className="header">
      <h2>{pageTitle}</h2>

      {isProfileOpen && (
        <div
          className="dropdown-overlay"
          onClick={() => setIsProfileOpen(false)}
        />
      )}

      <div className="header-user">
        <div className="header-greeting">
          <span className="welcome-text">Welcome back!</span>
          <span className="user-name">{displayName}</span>
        </div>

        <button
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className="profile-avatar"
        >
          {initial}
        </button>

        {isProfileOpen && (
          <div className="profile-dropdown">
            <div className="profile-info">
              <strong>{displayName}</strong>
              <span>{user?.email}</span>
            </div>

            <hr />

            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
