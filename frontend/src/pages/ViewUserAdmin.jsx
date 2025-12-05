// src/pages/ViewUserAdmin.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useViewUserViewModel } from "../viewmodels/useViewUserViewModel";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Avatar,
} from "@heroui/react";

export default function ViewUserAdmin() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading, error, user } = useViewUserViewModel(id);

  const allClasses = [
    { id: "L2INFO-TD1", name: "L2INFO-TD1" },
    { id: "L3INFO-TD2", name: "L3INFO-TD2" },
    { id: "L1TIC-TD1", name: "L1TIC-TD1" },
  ];

  const getClassLabel = (classeId) => {
    const cls = allClasses.find(c => c.id === classeId);
    return cls ? cls.name : classeId || "—";
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>;
  if (!user) return <div className="p-6 text-gray-500">User not found</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">View User</h1>
      <Card className="p-6 bg-white shadow-md rounded-2xl max-w-2xl mx-auto">
        <CardHeader className="flex flex-col items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">User Profile</h2>
          <Avatar
            src={user.photo_url || "https://via.placeholder.com/150"}
            className="w-32 h-32 border-4 border-gray-200 rounded-full"
            alt={`${user.nom}'s avatar`}
          />
        </CardHeader>

        <CardBody className="flex flex-col gap-4">
          <div>
            <strong className="text-gray-700">Full Name:</strong> {user.nom || "—"}
          </div>
          <div>
            <strong className="text-gray-700">Email:</strong> {user.email || "—"}
          </div>
          <div>
            <strong className="text-gray-700">CIN:</strong> {user.cin || "—"}
          </div>
          <div>
            <strong className="text-gray-700">Phone:</strong> {user.telephone || "—"}
          </div>
          <div>
            <strong className="text-gray-700">Role:</strong> {user.role || "—"}
          </div>

          {user.role === "Student" && (
            <div>
                <strong className="text-gray-700">Class:</strong> {user.classe_id || "—"}
            </div>
            )}
        {user.role === "Professor" && (
        <>
            <div>
            <strong className="text-gray-700">Classes Taught:</strong>{" "}
            {Array.isArray(user.classes) && user.classes.length > 0
                ? user.classes.join(", ")
                : "—"}
            </div>
            <div>
            <strong className="text-gray-700">Subjects Taught:</strong>{" "}
            {Array.isArray(user.subjects) && user.subjects.length > 0
                ? user.subjects.join(", ")
                : "—"}
            </div>
        </>
        )}
        </CardBody>

        <CardFooter className="flex justify-end">
          <Button
            variant="flat"
            onPress={() => navigate("/admin/user-management-admin")}
          >
            Back to List
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}