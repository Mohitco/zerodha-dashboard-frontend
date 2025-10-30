import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaChartLine,
  FaWallet,
  FaListAlt,
  FaClipboardList,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <FaChartLine />, path: "/" },
    { name: "Portfolio", icon: <FaWallet />, path: "/portfolio" },
    { name: "Orders", icon: <FaClipboardList />, path: "/orders" },
    { name: "Watchlist", icon: <FaListAlt />, path: "/watchlist" },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 left-4 z-50 text-2xl text-gray-700 dark:text-gray-200"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-full w-56 bg-white dark:bg-gray-800 shadow-md transform transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="p-4 flex flex-col items-start space-y-6 mt-12 lg:mt-0">
          {menuItems.map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-blue-500 cursor-pointer transition ${
                  isActive ? "text-blue-500 font-semibold" : ""
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="block">{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
