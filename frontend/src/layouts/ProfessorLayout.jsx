// src/layouts/ProfessorLayout.jsx
import React from 'react';
import ProfessorHeader from "../components/ProfessorHeader"; // 👈 Import the header
import ProfessorSideBar, { ProfessorSideBarItems } from "../components/ProfessorSideBar";
import { LayoutDashboard, Users, Clipboard } from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";

function ProfessorLayout() {
  const location = useLocation();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* 🔝 Header at the very top */}
      <ProfessorHeader />

      {/* Sidebar + Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar stays fixed */}
        <div className="fixed top-[64px] left-0 h-[calc(100vh-64px)] z-50">
          <ProfessorSideBar>
            <ProfessorSideBarItems 
              icon={<LayoutDashboard size={20} />} 
              text="Dashboard" 
              to="/professor/dashboard-professor" 
            />
            {/* Add more sidebar items here */}
          </ProfessorSideBar>
        </div>

        {/* Main content — shifted right and below header */}
        <main className="flex-1 ml-[260px] overflow-y-auto bg-gray-50 min-h-screen p-6 pt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ProfessorLayout;