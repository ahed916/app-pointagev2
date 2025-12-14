// src/viewmodels/useProfessorStudentsViewModel.js
import { useState, useEffect } from "react";
import { userApi } from "../models/api/userApi";

export function useProfessorStudentsViewModel() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await userApi.getProfessorStudents();
        setStudents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  return { students, loading, error };
}
