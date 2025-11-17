
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { useLoader } from "../LoaderContext";
import { useAuth } from "@/context/AuthContext";
import "./Header.css";

export default function Header() {
  const router = useRouter();
  const { showLoader, hideLoader } = useLoader();
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleNavigation = (path: string) => {
    showLoader();
    router.push(path);
    setTimeout(() => hideLoader(), 800);
  };

  const handleLogout = () => {
    showLoader();
    logout();
    setTimeout(() => hideLoader(), 800);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo" onClick={() => handleNavigation("/")}>
          <img src="/logo.png" alt="logo img" />
        </div>

        <nav className="header-nav">
          <div className="header-auth" ref={dropdownRef}>
            {!user ? (
              <>
                <button className="signin" onClick={() => handleNavigation("/login")}>
                  <i className="ri-login-circle-line"></i> Sign In
                </button>
                <button className="signup" onClick={() => handleNavigation("/register")}>
                  <i className="ri-user-add-line"></i> Sign Up
                </button>
              </>
            ) : (
              <>
              
                <div
                  className="user-avatar"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL}${user.avatar}`}
                    alt={user.name}
                    className="avatar-img"
                  />
                </div>

                {dropdownOpen && (
                  <div className="user-dropdown">
                    <button
                      className="dropdown-item logout"
                      onClick={handleLogout}
                    >
                      <i className="ri-logout-box-line"></i> Logout
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
