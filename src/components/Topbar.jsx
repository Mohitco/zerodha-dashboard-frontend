import React, { useContext, useState, useRef, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaMoon, FaSun, FaUserCircle, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Topbar() {
  const { dark, setDark } = useContext(ThemeContext);
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Handle profile click
  const handleProfileClick = () => {
    setOpenMenu(false);
    navigate("/profile");
  };
  const handleSettingClick = () => {
    setOpenMenu(false);
    navigate("/settings");
  };



  return (
    <header className="flex justify-between items-center p-4 bg-white dark:bg-[#0F172B] shadow-md transition-colors duration-300 relative">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src={logo} alt="logo" className="w-32 ml-10" />
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          {dark ? (
            <FaSun className="text-yellow-400 text-xl" />
          ) : (
            <FaMoon className="text-gray-600 text-xl" />
          )}
        </button>

        {/* Profile Dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
          >
            AK
          </button>

          {openMenu && (
            <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg shadow-lg py-2 z-20">
              <div className="px-4 py-2 border-b dark:border-gray-700">
                <p className="font-semibold text-gray-800 dark:text-gray-200">
                  Aadarsh Kumar
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  aadarsh@zerodha.com
                </p>
              </div>

              <button
                onClick={handleProfileClick}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <FaUserCircle className="mr-2" /> Profile
              </button>

              <button onClick={handleSettingClick} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                <FaCog className="mr-2" /> Settings
              </button>

              <button className="flex items-center w-full px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700">
                <FaSignOutAlt className="mr-2" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
