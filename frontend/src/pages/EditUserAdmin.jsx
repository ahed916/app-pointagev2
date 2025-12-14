// src/pages/EditUserAdmin.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEditUserViewModel } from "../viewmodels/useEditUserViewModel";
import {
  Input,
  Button,
  Select,
  SelectItem,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Avatar,
} from "@heroui/react";
import { Toaster, toast } from "react-hot-toast";

export default function EditUserAdmin() {
  const { id } = useParams(); // Get user ID from URL
  const navigate = useNavigate();
  const { loading, error, user, updateUser} = useEditUserViewModel(id);

  const allClasses = [
    { id: "L2INFO-TD1", name: "L2INFO-TD1", subjects: ["Java", "Conception", "AI"] },
    { id: "L3INFO-TD2", name: "L3INFO-TD2", subjects: ["SOA", "Dev Mobile", "Machine Learning"] },
    { id: "L1TIC-TD1", name: "L1TIC-TD1", subjects: ["Dev Web", "Dev Mobile", "French"] },
  ];

  const allSubjects = [
    "Java", "Conception", "AI", "SOA", "Dev Mobile", "Machine Learning", "Dev Web", "French"
  ];

  const [form, setForm] = useState({
    nom: "",
    email: "",
    cin: "",
    telephone: "",
    role: "",
    classe_id: "",
    classes: [],
    subjects: [],
    photo: null,
    photo_url: "", // to show current avatar
  });

  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (user) {
      // Ensure classe_id is a valid class name
      let validClasseId = "";
      if (user.classe_id) {
        // Check if it matches one of the known class names
        const isValid = allClasses.some(cls => cls.id === user.classe_id);
        if (isValid) {
          validClasseId = user.classe_id;
        }
      }
  
      setForm({
        nom: user.nom || "",
        email: user.email || "",
        cin: user.cin || "",
        telephone: user.telephone || "",
        role: user.role || "",
        classe_id: validClasseId, // ✅ guaranteed to be valid or empty
        classes: user.classes || [],
        subjects: user.subjects || [],
        photo: null,
        photo_url: user.photo_url || "",
      });
      setPreview(user.photo_url);
    }
  }, [user]);
 

  

  const handleChange = (key, value) => {
    // For multi-select fields, ensure value is an array
    if (key === "classes" || key === "subjects") {
      // value from Heroui is already an array when using selectionMode="multiple"
      setForm(prev => ({ ...prev, [key]: value }));
    } else {
      setForm(prev => ({ ...prev, [key]: value }));
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setForm(prev => ({
      ...prev,
      photo: file || null // ✅ always File or null
    }));
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!form.nom.trim()) return toast.error("❌ Full Name is required");
    if (!form.email.trim()) return toast.error("❌ Email is required");
    if (!form.role) return toast.error("❌ Role is required");
  
    const formData = new FormData();
    formData.append("nom", form.nom.trim());
    formData.append("email", form.email.trim());
    formData.append("role", form.role);
    formData.append("cin", form.cin?.trim() || "");
    formData.append("telephone", form.telephone?.trim() || "");
  
    if (form.role === "Student") {
      if (!form.classe_id) {
        toast.error("❌ Class is required for students");
        return;
      }
      // Students only have ONE classe
      formData.append("classe_id", form.classe_id);
    }
  
    if (form.role === "Professor") {
      const classesToSend = Array.isArray(form.classes) ? form.classes : [];
      const subjectsToSend = Array.isArray(form.subjects) ? form.subjects : [];
  
      formData.append("classes", JSON.stringify(classesToSend)); 
      formData.append("subjects", JSON.stringify(subjectsToSend));
    }
  
    if (form.photo instanceof File) {
      formData.append("photo", form.photo);
    }
  
    try {
      await updateUser(id, formData);
      toast.success("User updated successfully!", {
        position: "top-right",
        duration: 3000,
      });
      setTimeout(() => navigate("/admin/user-management-admin"), 1000);
    } catch (err) {
      toast.error("Failed to update user: " + err.message, {
        position: "top-right",
        duration: 5000,
      });
    }
  };
  
  

  const selectedClass = allClasses.find(cls => cls.id === form.classe_id);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">Edit User</h1>
      <Card className="p-6 bg-white shadow-md rounded-2xl max-w-2xl mx-auto">
        <CardHeader className="flex flex-col items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">User Information</h2>
          <div className="relative">
            <label htmlFor="photo-upload" className="cursor-pointer group">
              <Avatar
                src={preview || "https://via.placeholder.com/150"}
                className="w-32 h-32 border-4 border-gray-200 rounded-full"
              />
            </label>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardBody className="flex flex-col gap-4">
            <Input
              label="Full Name"
              value={form.nom}
              onValueChange={(v) => handleChange("nom", v)}
              isRequired
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onValueChange={(v) => handleChange("email", v)}
              isRequired
            />
            

  <Input
  label="CIN"
  placeholder="Enter CIN number"
  value={form.cin || ""}
  onValueChange={(v) => handleChange("cin", v)}
/>

<Input
  label="Phone Number"
  placeholder="Enter phone number"
  value={form.telephone || ""}
  onValueChange={(v) => handleChange("telephone", v)}
/>
            <Select
              label="Role"
              selectedKeys={form.role ? [form.role] : []}
              onSelectionChange={(keys) => handleChange("role", Array.from(keys)[0])}
            >
              <SelectItem key="Student">Student</SelectItem>
              <SelectItem key="Professor">Professor</SelectItem>
            </Select>

            {form.role === "Student" && (
              <Select
                label="Class"
                selectedKeys={form.classe_id ? [form.classe_id] : []}
                onSelectionChange={(keys) => handleChange("classe_id", Array.from(keys)[0])}
              >
                {allClasses.map(cls => (
                  <SelectItem key={cls.id}>{cls.name}</SelectItem>
                ))}
              </Select>
            )}

            {form.role === "Professor" && (
              <>
                <Select
                  label="Classes Taught"
                  selectionMode="multiple"
                  selectedKeys={form.classes}
                  onSelectionChange={(keys) => handleChange("classes", Array.from(keys))}
                >
                  {allClasses.map(cls => (
                    <SelectItem key={cls.id}>{cls.name}</SelectItem>
                  ))}
                </Select>
                <Select
                  label="Subjects Taught"
                  selectionMode="multiple"
                  selectedKeys={form.subjects}
                  onSelectionChange={(keys) => handleChange("subjects", Array.from(keys))}
                >
                  {allSubjects.map(subj => (
                    <SelectItem key={subj}>{subj}</SelectItem>
                  ))}
                </Select>
              </>
            )}
          </CardBody>

          <CardFooter className="flex justify-end gap-3">
            <Button variant="flat" onPress={() => navigate("/admin/user-management-admin")}>
              Cancel
            </Button>
            <Button color="primary" type="submit" isLoading={loading} isDisabled={loading}>
              Save Changes
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}