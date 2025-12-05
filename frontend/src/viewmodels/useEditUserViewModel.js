// src/viewmodels/useEditUserViewModel.js
import { useState, useEffect } from "react";
import { userApi } from "../models/api/userApi";

export function useEditUserViewModel(userId) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await userApi.getUserById(userId);
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  const updateUser = async (id, formData) => {
    return await userApi.updateUser(id, formData);
  };

  return { user, loading, error, updateUser };
}
