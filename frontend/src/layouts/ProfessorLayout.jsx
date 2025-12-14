// src/layouts/ProfessorLayout.jsx
import React from 'react';
import ProfessorSideBar, { ProfessorSideBarItems } from "../components/ProfessorSideBar";
import { LayoutDashboard, Users, Clipboard, LogOut, ClipboardClock } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";

function ProfessorLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const userRaw = localStorage.getItem("user");
  let user = null;
  if (userRaw) {
    try {
      user = JSON.parse(userRaw);
    } catch (e) {
      console.error("Invalid user data in localStorage");
    }
  }
  const userName = user?.nom || "Professor";

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Sidebar + Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar stays fixed */}
        <div className="fixed top-0 left-0 h-full z-50">
          <ProfessorSideBar>
            <ProfessorSideBarItems 
              icon={<LayoutDashboard size={20} />} 
              text="Dashboard" 
              to="/professor/dashboard" 
            />
            <ProfessorSideBarItems 
              icon={<Users size={20} />} 
              text="My Students" 
              to="/professor/students" 
            />
            <ProfessorSideBarItems 
              icon={<ClipboardClock size={20} />} 
              text="Attendance" 
              to="/professor/attendance" 
            />
            {/* Add more sidebar items here */}
          </ProfessorSideBar>
        </div>

        {/* Main content area with floating user info */}
        <div className="flex-1 ml-[260px] overflow-y-auto bg-gray-50 min-h-screen relative">
          {/* Floating user info in top-right corner */}
          <div className="absolute right-6 top-6 z-10 flex items-center gap-2">
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <div className="flex items-center gap-2 cursor-pointer">
                  <div className="text-right hidden sm:block">
                    <span className="text-gray-800 font-medium text-sm">{userName}</span>
                    <div className="text-gray-500 text-xs">Professor</div>
                  </div>
                  <Avatar
                    src={user?.photo_url || `https://i.pravatar.cc/150?u=${user?.id || 'prof'}`}
                    size="sm"
                    alt={userName}
                  />
                </div>
              </DropdownTrigger>
              <DropdownMenu aria-label="User Actions">
                <DropdownItem
                  key="logout"
                  color="danger"
                  startContent={<LogOut size={16} />}
                  onPress={handleLogout}
                >
                  Log out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
          
          {/* Main content with proper top padding */}
          <main className="p-6 pt-20">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default ProfessorLayout;