import React from 'react';
import { Card, CardBody, CardFooter, CardHeader, Avatar, Button, Progress } from "@heroui/react";
import { BarChart3, Users, CheckCircle, AlertCircle, Calendar, Clock } from "lucide-react";

function ProfessorDashboard() {
  // Fake data for dashboard
  const dashboardStats = {
    totalStudents: 87,
    presentToday: 72,
    absentToday: 15,
    attendanceRate: 82.8
  };

  const classStats = [
    { className: "L2INFO-TD1", students: 24, present: 21, rate: 87.5 },
    { className: "L3INFO-TD2", students: 18, present: 15, rate: 83.3 },
    { className: "L1TIC-TD1", students: 32, present: 26, rate: 81.3 },
    { className: "M2AI-G1", students: 13, present: 10, rate: 76.9 }
  ];

  const recentActivity = [
    { id: 1, student: "Ahed Hmad", class: "L2INFO-TD1", time: "09:15 AM", status: "present" },
    { id: 2, student: "Sarah Ben Ali", class: "L3INFO-TD2", time: "09:12 AM", status: "present" },
    { id: 3, student: "Mohamed Trabelsi", class: "L1TIC-TD1", time: "09:10 AM", status: "absent" },
    { id: 4, student: "Leila Gharbi", class: "M2AI-G1", time: "09:08 AM", status: "present" },
    { id: 5, student: "Karim Zouari", class: "L2INFO-TD1", time: "09:05 AM", status: "present" }
  ];

  const attendanceTrend = [
    { day: "Mon", rate: 85 },
    { day: "Tue", rate: 82 },
    { day: "Wed", rate: 79 },
    { day: "Thu", rate: 88 },
    { day: "Fri", rate: 82 },
    { day: "Sat", rate: 76 },
    { day: "Sun", rate: 0 }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Professor Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your attendance overview for today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-blue-500 rounded-lg mr-4">
              <Users className="text-white" size={24} />
            </div>
            <div>
              <p className="text-blue-800 text-sm font-medium">Total Students</p>
              <p className="text-2xl font-bold text-blue-900">{dashboardStats.totalStudents}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-green-500 rounded-lg mr-4">
              <CheckCircle className="text-white" size={24} />
            </div>
            <div>
              <p className="text-green-800 text-sm font-medium">Present Today</p>
              <p className="text-2xl font-bold text-green-900">{dashboardStats.presentToday}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-red-500 rounded-lg mr-4">
              <AlertCircle className="text-white" size={24} />
            </div>
            <div>
              <p className="text-red-800 text-sm font-medium">Absent Today</p>
              <p className="text-2xl font-bold text-red-900">{dashboardStats.absentToday}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-purple-500 rounded-lg mr-4">
              <BarChart3 className="text-white" size={24} />
            </div>
            <div>
              <p className="text-purple-800 text-sm font-medium">Attendance Rate</p>
              <p className="text-2xl font-bold text-purple-900">{dashboardStats.attendanceRate}%</p>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class Statistics */}
        <div className="lg:col-span-2">
          <Card className="mb-6">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Class Attendance</h2>
              <Button color="primary" size="sm">Start Session</Button>
            </CardHeader>
            <CardBody className="p-0">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Present</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {classStats.map((cls) => (
                    <tr key={cls.className} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900">{cls.className}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{cls.students}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-green-600">{cls.present}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <Progress 
                            value={cls.rate} 
                            color={cls.rate >= 80 ? "success" : "warning"} 
                            className="w-20 h-2 mr-2" 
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
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Weekly Attendance Trend</h2>
            </CardHeader>
            <CardBody>
              <div className="flex items-end justify-between h-48">
                {attendanceTrend.map((day) => (
                  <div key={day.day} className="flex flex-col items-center w-10">
                    <div className="text-xs text-gray-500 mb-1">{day.day}</div>
                    <div 
                      className="w-8 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                      style={{ height: `${day.rate}%` }}
                    ></div>
                    <div className="text-xs mt-1 font-medium">{day.rate}%</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Recent Activity */}
        <div>
          <Card className="mb-6">
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Recent Activity</h2>
            </CardHeader>
            <CardBody className="divide-y divide-gray-200">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="py-3 flex items-start">
                  <Avatar 
                    src={`https://i.pravatar.cc/150?u=${activity.student}`} 
                    size="sm" 
                    className="mr-3"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{activity.student}</p>
                    <p className="text-xs text-gray-500">{activity.class}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      activity.status === 'present' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {activity.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardBody>
            <CardFooter>
              <Button variant="bordered" size="sm" className="w-full">View All Activity</Button>
            </CardFooter>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Quick Actions</h2>
            </CardHeader>
            <CardBody className="space-y-3">
              <Button color="primary" startContent={<Calendar size={16} />}>
                Start Attendance Session
              </Button>
              <Button color="secondary" startContent={<Users size={16} />}>
                Manage Students
              </Button>
              <Button color="default" startContent={<BarChart3 size={16} />}>
                View Reports
              </Button>
              <Button color="default" startContent={<Clock size={16} />}>
                Schedule Session
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ProfessorDashboard;