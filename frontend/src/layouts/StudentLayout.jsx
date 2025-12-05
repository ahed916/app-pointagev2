// src/layouts/StudentLayout.jsx  ← RENAME FILE!
import React from 'react';
import StudentHeader from "../components/StudentHeader";
import StudentSideBar, { StudentSideBarItems } from "../components/StudentSideBar";
import { LayoutDashboard } from "lucide-react"; // Only import what you use
import { Outlet, useLocation } from "react-router-dom";

function StudentLayout() {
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
      <StudentHeader />
      <div className="flex flex-1 overflow-hidden">
        <div className="fixed top-[64px] left-0 h-[calc(100vh-64px)] z-50">
          <StudentSideBar>
            <StudentSideBarItems 
              icon={<LayoutDashboard size={20} />} 
              text="Dashboard" 
              to="/student/dashboard" // ✅ Correct student route
            />
            {/* Add other student-specific routes */}
          </StudentSideBar>
        </div>
        <main className="flex-1 ml-[260px] overflow-y-auto bg-gray-50 min-h-screen p-6 pt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default StudentLayout;