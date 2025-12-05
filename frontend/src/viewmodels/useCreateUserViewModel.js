// src/viewmodels/useCreateUserViewModel.js
import { useState } from "react";
import { userApi } from "../models/api/userApi";

export function useCreateUserViewModel() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createUser = async (userObject) => {
    // ← plain object, not FormData
    try {
      setLoading(true);
      setError(null);

      // Validate required fields
      const { nom, email, password, role } = userObject;
      if (!nom || !email || !password || !role) {
        throw new Error("Required fields are missing");
      }

      const result = await userApi.createUser(userObject);
      return result;
    } catch (err) {
      setError(err.message || "Failed to create user");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, createUser };
}
