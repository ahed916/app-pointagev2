// src/models/api/userApi.js
const API_BASE = "http://localhost:8000";

export const userApi = {
  // ✅ Make sure this function exists and is spelled correctly
  async getAllUsers() {
    const res = await fetch(`${API_BASE}/api/users/`);
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || "Failed to fetch users");
    }
    return res.json();
  },

  async createUser(userObject) {
    const formData = new FormData();
    formData.append("nom", userObject.nom);
    formData.append("email", userObject.email);
    formData.append("password", userObject.password);
    formData.append("cin", userObject.cin || "");
    formData.append("telephone", userObject.telephone || "");
    formData.append("role", userObject.role);

    if (userObject.role === "Student") {
      formData.append("classe_id", userObject.classe_id || "");
    }

    if (userObject.role === "Professor") {
      formData.append("classes", JSON.stringify(userObject.classes || []));
      formData.append("subjects", JSON.stringify(userObject.subjects || []));
    }

    if (userObject.photo instanceof File) {
      formData.append("photo", userObject.photo);
    }

    const res = await fetch(`${API_BASE}/api/users/create`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      let message = "Failed to create user";
      try {
        const data = await res.json();
        message = data.detail || "Server error";
      } catch (e) {
        message = res.statusText || "Network error";
      }
      throw new Error(message);
    }

    return res.json();
  },

  async deleteUser(userId) {
    const res = await fetch(`${API_BASE}/api/users/${userId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      let message = "Failed to delete user";
      try {
        const data = await res.json();
        message = data.detail || res.statusText || "Server error";
      } catch (e) {
        message = "Network error";
      }
      throw new Error(message);
    }
    return true;
  },

  async getUserById(id) {
    const res = await fetch(`${API_BASE}/api/users/${id}`);
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || "Failed to load user");
    }
    return res.json();
  },

  async updateUser(userId, userObject) {
    const formData = new FormData();

    // Only append fields that have values
    if (userObject.nom) formData.append("nom", userObject.nom);
    if (userObject.email) formData.append("email", userObject.email);
    if (userObject.password) formData.append("password", userObject.password);
    if (userObject.cin !== undefined)
      formData.append("cin", userObject.cin || "");
    if (userObject.telephone !== undefined)
      formData.append("telephone", userObject.telephone || "");
    if (userObject.role) formData.append("role", userObject.role);

    if (userObject.role === "Student" && userObject.classe_id) {
      formData.append("classe_id", userObject.classe_id);
    }

    if (userObject.role === "Professor") {
      formData.append("classes", JSON.stringify(userObject.classes || []));
      formData.append("subjects", JSON.stringify(userObject.subjects || []));
    }

    if (userObject.photo instanceof File) {
      formData.append("photo", userObject.photo);
    }

    const res = await fetch(`${API_BASE}/api/users/${userId}`, {
      method: "PUT",
      body: formData,
    });

    if (!res.ok) {
      let message = "Failed to update user";
      try {
        const data = await res.json();
        if (data?.detail) {
          if (typeof data.detail === "string") {
            message = data.detail;
          } else if (Array.isArray(data.detail)) {
            message = data.detail.map((e) => e.msg || "").join("; ");
          } else {
            message = JSON.stringify(data.detail);
          }
        }
      } catch (e) {
        message = res.statusText || "Server error";
      }
      throw new Error(message);
    }

    return res.json();
  },

  // ✅ FIXED: Get current professor ID from localStorage and pass it to backend
  async getProfessorStudents() {
    // Get current user from localStorage
    const userRaw = localStorage.getItem("user");
    const user = userRaw ? JSON.parse(userRaw) : null;

    if (!user || user.role !== "Professor") {
      console.error("Authentication error: Not a professor or no user data");
      throw new Error("Not authenticated as professor");
    }

    console.log("Making request for professor ID:", user.id);

    // Pass professor ID as URL parameter
    const res = await fetch(`${API_BASE}/api/professor/students/${user.id}`);
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error("API Error:", errorData);
      throw new Error(errorData.detail || "Failed to fetch students");
    }
    return res.json();
  },

  // Add this method
  async startPointageSession() {
    // Get current professor from localStorage
    const userRaw = localStorage.getItem("user");
    const user = userRaw ? JSON.parse(userRaw) : null;

    if (!user || user.role !== "Professor") {
      throw new Error("Not authenticated as professor");
    }

    const res = await fetch(`${API_BASE}/api/professor/sessions`, {
      method: "POST",
      headers: {
        "X-Professor-ID": user.id.toString(), // ✅ This header is required
        "Content-Type": "application/json", // ✅ Optional but good practice
      },
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || "Failed to start session");
    }

    return res.json();
  },
};
