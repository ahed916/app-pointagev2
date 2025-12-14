import React from 'react';
import { Card, CardBody, CardFooter, CardHeader, Avatar, Button, Progress, Badge } from "@heroui/react";
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  BarChart3, 
  TrendingUp, 
  User, 
  Layers, 
  Clock,
  Settings,
  Activity,
  Eye
} from "lucide-react";

function DashboardAdmin() {
  // Fake data for admin dashboard
  const adminStats = {
    totalStudents: 215,
    totalProfessors: 12,
    totalClasses: 8,
    presentStudents: 189,
    absentStudents: 26,
    attendanceRate: 87.9,
    activeSessions: 3,
    totalAttendanceRecords: 1247
  };

  const classAttendance = [
    { className: "L2INFO-TD1", students: 24, present: 21, absent: 3, rate: 87.5 },
    { className: "L3INFO-TD2", students: 18, present: 15, absent: 3, rate: 83.3 },
    { className: "L1TIC-TD1", students: 32, present: 28, absent: 4, rate: 87.5 },
    { className: "M2AI-G1", students: 13, present: 11, absent: 2, rate: 84.6 },
    { className: "L2INFO-TD2", students: 22, present: 19, absent: 3, rate: 86.4 },
    { className: "L3TIC-TD1", students: 28, present: 24, absent: 4, rate: 85.7 },
    { className: "M1DS-G1", students: 15, present: 13, absent: 2, rate: 86.7 },
    { className: "L1INFO-TD1", students: 26, present: 22, absent: 4, rate: 84.6 }
  ];

  const professors = [
    { id: 2, name: "MONGI IDOUDI", email: "MongiIIdoudi1963@gmail.com", classes: 3, students: 65, status: "active" },
    { id: 3, name: "Ahed Hmad", email: "ahedhmad@example.com", classes: 2, students: 42, status: "active" },
    { id: 17, name: "Mohssen", email: "Mohssen@gmail.com", classes: 2, students: 38, status: "active" },
    { id: 20, name: "Karim Zouari", email: "karim.zouari@isimm.tn", classes: 2, students: 45, status: "active" },
    { id: 25, name: "Safa Ben Salah", email: "safa.bensalah@isimm.tn", classes: 1, students: 18, status: "active" },
    { id: 28, name: "Leila Gharbi", email: "leila.gharbi@isimm.tn", classes: 2, students: 41, status: "active" },
    { id: 31, name: "Omar Dridi", email: "omar.dridi@isimm.tn", classes: 1, students: 13, status: "active" },
    { id: 35, name: "Nadia Bouaziz", email: "nadia.bouaziz@isimm.tn", classes: 2, students: 39, status: "active" },
    { id: 38, name: "Tarek Jarraya", email: "tarek.jarraya@isimm.tn", classes: 2, students: 44, status: "active" },
    { id: 42, name: "Rim Ben Amor", email: "rim.benamor@isimm.tn", classes: 1, students: 15, status: "active" },
    { id: 45, name: "Fedi Chaabane", email: "fedi.chaabane@isimm.tn", classes: 2, students: 40, status: "active" },
    { id: 48, name: "Sami Trabelsi", email: "sami.trabelsi@isimm.tn", classes: 1, students: 13, status: "active" }
  ];

  const recentActivity = [
    { id: 1, user: "Ahed Hmad", action: "started attendance session", class: "L2INFO-TD1", time: "10:15 AM" },
    { id: 2, user: "MONGI IDOUDI", action: "marked 21 students present", class: "L2INFO-TD1", time: "10:12 AM" },
    { id: 3, user: "Mohssen", action: "started attendance session", class: "L3INFO-TD2", time: "10:10 AM" },
    { id: 4, user: "Admin", action: "created new user: Karim Zouari", role: "Professor", time: "09:45 AM" },
    { id: 5, user: "Admin", action: "deleted user: Test Student", role: "Student", time: "09:30 AM" },
    { id: 6, user: "Ahed Hmad", action: "marked 15 students present", class: "L3INFO-TD2", time: "09:25 AM" }
  ];

  const attendanceTrend = [
    { day: "Mon", rate: 85, sessions: 4 },
    { day: "Tue", rate: 82, sessions: 3 },
    { day: "Wed", rate: 79, sessions: 5 },
    { day: "Thu", rate: 88, sessions: 4 },
    { day: "Fri", rate: 82, sessions: 3 },
    { day: "Sat", rate: 76, sessions: 2 },
    { day: "Sun", rate: 0, sessions: 0 }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600">Comprehensive overview of your institution's attendance system.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-blue-500 rounded-lg mr-4">
              <GraduationCap className="text-white" size={24} />
            </div>
            <div>
              <p className="text-blue-800 text-sm font-medium">Total Students</p>
              <p className="text-2xl font-bold text-blue-900">{adminStats.totalStudents}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-purple-500 rounded-lg mr-4">
              <User className="text-white" size={24} />
            </div>
            <div>
              <p className="text-purple-800 text-sm font-medium">Total Professors</p>
              <p className="text-2xl font-bold text-purple-900">{adminStats.totalProfessors}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-green-500 rounded-lg mr-4">
              <CheckCircle className="text-white" size={24} />
            </div>
            <div>
              <p className="text-green-800 text-sm font-medium">Present Students</p>
              <p className="text-2xl font-bold text-green-900">{adminStats.presentStudents}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-red-500 rounded-lg mr-4">
              <AlertCircle className="text-white" size={24} />
            </div>
            <div>
              <p className="text-red-800 text-sm font-medium">Absent Students</p>
              <p className="text-2xl font-bold text-red-900">{adminStats.absentStudents}</p>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class Attendance Overview */}
        <div className="lg:col-span-2">
          <Card className="mb-6">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Class Attendance Overview</h2>
              <Button color="primary" size="sm" startContent={<Eye size={16} />}>
                View All Classes
              </Button>
            </CardHeader>
            <CardBody className="p-0">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Present</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Absent</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {classAttendance.map((cls) => (
                    <tr key={cls.className} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900">{cls.className}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{cls.students}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-green-600">{cls.present}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-red-600">{cls.absent}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <Progress 
                            value={cls.rate} 
                            color={cls.rate >= 85 ? "success" : "warning"} 
                            className="w-16 h-2 mr-2" 
                          />
                          <span className="text-sm font-medium">{cls.rate}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardBody>
          </Card>

          {/* Attendance Trend */}
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Weekly Attendance Trend</h2>
              <Badge color="primary" variant="flat">87.9% Avg</Badge>
            </CardHeader>
            <CardBody>
              <div className="flex items-end justify-between h-48">
                {attendanceTrend.map((day) => (
                  <div key={day.day} className="flex flex-col items-center w-12">
                    <div className="text-xs text-gray-500 mb-1 font-medium">{day.day}</div>
                    <div 
                      className="w-8 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                      style={{ height: `${day.rate}%` }}
                    ></div>
                    <div className="text-xs mt-1 font-bold text-blue-600">{day.rate}%</div>
                    <div className="text-[10px] text-gray-400 mt-1">{day.sessions} sessions</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Professors List */}
        <div>
          <Card className="mb-6">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Professors Management</h2>
              {/* ✅ REMOVED: Add Professor button */}
            </CardHeader>
            <CardBody className="divide-y divide-gray-200">
              {professors.slice(0, 6).map((prof) => (
                <div key={prof.id} className="py-3 flex items-center">
                  <Avatar 
                    src={`https://i.pravatar.cc/150?u=${prof.name.replace(/\s+/g, '')}`} 
                    size="sm" 
                    className="mr-3"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{prof.name}</p>
                    <p className="text-xs text-gray-500">{prof.classes} classes • {prof.students} students</p>
                  </div>
                  <Badge color="success" variant="flat" size="sm">
                    Active
                  </Badge>
                </div>
              ))}
            </CardBody>
            <CardFooter>
              <Button variant="bordered" size="sm" className="w-full">View All Professors</Button>
            </CardFooter>
          </Card>

          {/* Recent Activity */}
          <Card className="mb-6">
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Recent Activity</h2>
            </CardHeader>
            <CardBody className="divide-y divide-gray-200">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="py-3">
                  <div className="flex items-start">
                    <div className="p-2 bg-gray-100 rounded-lg mr-3">
                      <Activity className="text-gray-600" size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        <span className="font-bold">{activity.user}</span> {activity.action}
                        {activity.class && <span className="text-gray-600"> in {activity.class}</span>}
                        {activity.role && <span className="text-gray-600"> as {activity.role}</span>}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Admin Actions</h2>
            </CardHeader>
            <CardBody className="space-y-3">
              <Button color="primary" startContent={<User size={16} />}>
                Manage Users
              </Button>
              <Button color="secondary" startContent={<Calendar size={16} />}>
                Manage Classes
              </Button>
              <Button color="default" startContent={<BarChart3 size={16} />}>
                View Reports
              </Button>
              <Button color="default" startContent={<Settings size={16} />}>
                System Settings
              </Button>
              <Button color="default" startContent={<Layers size={16} />}>
                Database Backup
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* System Stats Footer */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gray-50">
          <CardBody className="flex items-center justify-between">
            <div className="flex items-center">
              <Clock className="text-gray-600 mr-2" size={20} />
              <div>
                <p className="text-sm text-gray-600">Active Sessions</p>
                <p className="font-bold text-gray-900">{adminStats.activeSessions}</p>
              </div>
            </div>
            <TrendingUp className="text-green-500" size={24} />
          </CardBody>
        </Card>
        <Card className="bg-gray-50">
          <CardBody className="flex items-center justify-between">
            <div className="flex items-center">
              <BarChart3 className="text-gray-600 mr-2" size={20} />
              <div>
                <p className="text-sm text-gray-600">Total Records</p>
                <p className="font-bold text-gray-900">{adminStats.totalAttendanceRecords}</p>
              </div>
            </div>
            <CheckCircle className="text-blue-500" size={24} />
          </CardBody>
        </Card>
        <Card className="bg-gray-50">
          <CardBody className="flex items-center justify-between">
            <div className="flex items-center">
              <Layers className="text-gray-600 mr-2" size={20} />
              <div>
                <p className="text-sm text-gray-600">Total Classes</p>
                <p className="font-bold text-gray-900">{adminStats.totalClasses}</p>
              </div>
            </div>
            <GraduationCap className="text-purple-500" size={24} />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export default DashboardAdmin;