import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { ThemeProvider } from "./context/ThemeContext";
import Dashboard from "./Pages/Dashboard";
import Portfolio from "./Pages/Portfolio";
import OrdersPage from "./Pages/OrdersPage";
import WatchlistPage from "./Pages/Watchlist";
import ProfilePage from "./Pages/ProfilePage";
import Settings from "./Pages/Settings";

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="flex h-screen bg-gray-100 dark:bg-[#0a0f1a] text-gray-900 dark:text-gray-100 transition-all">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-y-auto p-4">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/watchlist" element={<WatchlistPage />} />
                <Route path="/Profile" element={<ProfilePage/>} />
                <Route path="/settings" element={<Settings/>} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}
