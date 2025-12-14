import React from 'react';
import { Card, CardBody, CardFooter, CardHeader, Avatar, Button, Progress, Badge } from "@heroui/react";
import { 
  GraduationCap, 
  CheckCircle, 
  AlertCircle, 
  Calendar, 
  BarChart3, 
  TrendingUp, 
  Clock,
  BookOpen,
  Users
} from "lucide-react";

function StudentDashboard() {
  // Fake student data
  const studentInfo = {
    id: 21,
    name: "abir farjallah",
    email: "abirfarjallah@gmail.com",
    class: "L3INFO-TD2",
    totalSessions: 42,
    presentSessions: 37,
    absentSessions: 5,
    attendanceRate: 88.1,
    currentWeekPresent: 4,
    currentWeekTotal: 5
  };

  const classStats = [
    { subject: "Java", total: 12, present: 11, rate: 91.7 },
    { subject: "SOA", total: 10, present: 9, rate: 90.0 },
    { subject: "Machine Learning", total: 8, present: 7, rate: 87.5 },
    { subject: "Dev Mobile", total: 12, present: 10, rate: 83.3 }
  ];

  const recentAttendance = [
    { date: "Dec 12, 2025", subject: "Java", status: "present", time: "09:15 AM" },
    { date: "Dec 11, 2025", subject: "SOA", status: "present", time: "10:30 AM" },
    { date: "Dec 10, 2025", subject: "Machine Learning", status: "absent", time: "14:00 PM" },
    { date: "Dec 9, 2025", subject: "Dev Mobile", status: "present", time: "11:45 AM" },
    { date: "Dec 8, 2025", subject: "Java", status: "present", time: "09:20 AM" }
  ];

  const attendanceTrend = [
    { week: "Week 1", rate: 80 },
    { week: "Week 2", rate: 85 },
    { week: "Week 3", rate: 90 },
    { week: "Week 4", rate: 88 },
    { week: "Week 5", rate: 92 },
    { week: "Current", rate: 80 }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
        <p className="text-gray-600">Welcome back, {studentInfo.name}! Here's your attendance overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-blue-500 rounded-lg mr-4">
              <GraduationCap className="text-white" size={24} />
            </div>
            <div>
              <p className="text-blue-800 text-sm font-medium">Total Sessions</p>
              <p className="text-2xl font-bold text-blue-900">{studentInfo.totalSessions}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-green-500 rounded-lg mr-4">
              <CheckCircle className="text-white" size={24} />
            </div>
            <div>
              <p className="text-green-800 text-sm font-medium">Present</p>
              <p className="text-2xl font-bold text-green-900">{studentInfo.presentSessions}</p>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardBody className="flex items-center">
            <div className="p-3 bg-red-500 rounded-lg mr-4">
              <AlertCircle className="text-white" size={24} />
            </div>
            <div>
              <p className="text-red-800 text-sm font-medium">Absent</p>
              <p className="text-2xl font-bold text-red-900">{studentInfo.absentSessions}</p>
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
              <p className="text-2xl font-bold text-purple-900">{studentInfo.attendanceRate}%</p>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class Attendance Breakdown */}
        <div className="lg:col-span-2">
          <Card className="mb-6">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Class Attendance Breakdown</h2>
              <div className="flex items-center text-sm text-gray-600">
                <BookOpen className="mr-1" size={16} />
                {studentInfo.class}
              </div>
            </CardHeader>
            <CardBody className="p-0">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Present</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {classStats.map((subject) => (
                    <tr key={subject.subject} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900">{subject.subject}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{subject.total}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-green-600">{subject.present}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <Progress 
                            value={subject.rate} 
                            color={subject.rate >= 85 ? "success" : "warning"} 
                            className="w-16 h-2 mr-2" 
                          />
                          <span className="text-sm font-medium">{subject.rate}%</span>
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
              <h2 className="text-xl font-semibold text-gray-800">Attendance Trend</h2>
              <Badge color="primary" variant="flat">{studentInfo.attendanceRate}% Overall</Badge>
            </CardHeader>
            <CardBody>
              <div className="flex items-end justify-between h-48">
                {attendanceTrend.map((week) => (
                  <div key={week.week} className="flex flex-col items-center w-12">
                    <div className="text-xs text-gray-500 mb-1 font-medium">{week.week}</div>
                    <div 
                      className="w-8 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                      style={{ height: `${week.rate}%` }}
                    ></div>
                    <div className="text-xs mt-1 font-bold text-blue-600">{week.rate}%</div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Student Profile & Recent Activity */}
        <div>
          {/* Student Profile */}
          <Card className="mb-6">
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Student Profile</h2>
            </CardHeader>
            <CardBody className="flex flex-col items-center">
              <Avatar 
                src={`https://i.pravatar.cc/150?u=${studentInfo.id}`}
                size="xl"
                className="w-24 h-24 mb-4"
              />
              <h3 className="text-lg font-bold text-gray-900">{studentInfo.name}</h3>
              <p className="text-gray-600 text-sm mb-2">{studentInfo.email}</p>
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <GraduationCap className="mr-1" size={14} />
                {studentInfo.class}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${studentInfo.attendanceRate}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600">{studentInfo.attendanceRate}% Attendance</p>
            </CardBody>
          </Card>

          {/* Recent Attendance */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-800">Recent Attendance</h2>
            </CardHeader>
            <CardBody className="divide-y divide-gray-200">
              {recentAttendance.map((record, index) => (
                <div key={index} className="py-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{record.subject}</p>
                      <p className="text-xs text-gray-500">{record.date}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <Badge 
                        color={record.status === 'present' ? "success" : "danger"} 
                        variant="flat" 
                        size="sm"
                      >
                        {record.status === 'present' ? 'Present' : 'Absent'}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">{record.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Current Week Summary */}
      <div className="mt-8">
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
          <CardBody className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h2 className="text-xl font-bold mb-2">Current Week Attendance</h2>
              <p className="text-blue-100">
                You've attended <span className="font-bold">{studentInfo.currentWeekPresent}</span> out of{" "}
                <span className="font-bold">{studentInfo.currentWeekTotal}</span> sessions this week
              </p>
            </div>
            <div className="flex items-center">
              <div className="text-center mr-6">
                <div className="text-2xl font-bold">{studentInfo.currentWeekPresent}</div>
                <div className="text-sm text-blue-200">Present</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{studentInfo.currentWeekTotal - studentInfo.currentWeekPresent}</div>
                <div className="text-sm text-blue-200">Absent</div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export default StudentDashboard;