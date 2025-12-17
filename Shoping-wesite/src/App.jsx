import { Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Sidebar from "./Pages/Sidebar";
import Navbar from "./Pages/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashborad from "./Pages/Dashborad";
import Card from "./Pages/Card";

function App() {
  const location = useLocation();

  // Hide layout for login/register
  const hideLayout = location.pathname === "/login" || location.pathname === "/register";

  // Sidebar default: open on md+, closed on sm
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      {!hideLayout && <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />}

      <div className="flex pt-16"> {/* pt-16 = navbar height */}

        {/* Sidebar */}
        {!hideLayout && <Sidebar sidebarOpen={sidebarOpen} />}

        {/* Main Content */}
        <div
          className={`flex-1 transition-all duration-300 p-4
            ${!hideLayout && sidebarOpen ? "ml-64" : "ml-0"}`}
        >
          {/* Routes */}
          <Routes>
            <Route path="/" element={<Dashborad />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>

          {/* Card below navbar, aligned with content area */}
          {!hideLayout && <Card />}
        </div>
      </div>
    </div>
  );
}

export default App;
