// src/components/StudentHeader.jsx  ← RENAME FILE!
import React from "react";
import { Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from "@heroui/react";
import { LogOut } from "lucide-react";
import isimmLogo from "../assets/isimmLogo.png";
import { useNavigate } from "react-router-dom";

export default function StudentHeader() {
  const navigate = useNavigate();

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

  // ✅ Fixed: fallback to "Student", not "Professor"
  const userName = user?.nom || "Student";

  return (
    <header className="h-16 bg-gradient-to-r from-blue-300 to-indigo-800 shadow-lg">
      <div className="px-5 h-full flex items-center justify-between">
        {/* Left: Logo + App Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/20 flex items-center justify-center">
            <img
              src={isimmLogo}
              alt="ISIMM"
              className="w-6 h-6 object-contain"
            />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight hidden md:block">
            Smart Attendance System
          </h1>
        </div>

        {/* Right: User Info + Avatar */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end text-right">
            <span className="text-white font-medium text-sm">{userName}</span>
            <span className="text-blue-100 text-xs">Student</span> {/* ✅ Correct role */}
          </div>
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Button
                variant="flat"
                size="sm"
                isIconOnly
                className="bg-white/10 text-white hover:bg-white/20"
              >
                <Avatar
                  // ✅ Fixed pravatar fallback
                  src={user?.photo_url || `https://i.pravatar.cc/150?u=${user?.id || 'student'}`}
                  size="sm"
                  alt={userName}
                />
              </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="User Actions">
              <DropdownItem key="profile" isReadOnly>
                <div className="flex flex-col">
                  <span className="font-semibold">{userName}</span>
                  <span className="text-xs text-gray-500">Student</span> {/* ✅ */}
                </div>
              </DropdownItem>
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
      </div>
    </header>
  );
}