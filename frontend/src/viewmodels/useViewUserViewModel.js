// src/viewmodels/useViewUserViewModel.js
import { useState, useEffect } from "react";
import { userApi } from "../models/api/userApi"; // reuse the API from earlier

export function useViewUserViewModel(userId) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        const userData = await userApi.getUserById(userId);
        setUser(userData);
      } catch (err) {
        setError(err.message || "Failed to load user");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  return { loading, error, user };
}
