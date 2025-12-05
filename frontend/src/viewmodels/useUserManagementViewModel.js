// src/viewmodels/useUserManagementViewModel.js
import { useState, useEffect } from "react";
import { userApi } from "../models/api/userApi"; // ✅ Correct import

export function useUserManagementViewModel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUsers = async () => {
    try {
      const data = await userApi.getAllUsers(); // ✅ This should work
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    await userApi.deleteUser(userId);
  };

  const refetch = () => {
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return {
    users,
    loading,
    error,
    refetch,
    deleteUser,
  };
}
