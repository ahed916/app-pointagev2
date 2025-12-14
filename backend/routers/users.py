# routers/users.py
import re
from fastapi import APIRouter, Path, UploadFile, File, Form, HTTPException
from typing import List, Optional
import json
import bcrypt
from supabase_client import supabase
from models.schemas import UserCreate, UserListResponse, UserResponse
from utils.storage import upload_avatar


router = APIRouter()

# -----------------------------
# Helper function for professor courses
# -----------------------------


async def assign_professor_courses_db(prof_id: int, classes: List[str], subjects: List[str]):
    """Create entries in prof_class_cour for professor"""
    for cls_name in classes:
        # Get class ID
        cls = supabase.table("classe").select("id").eq("name", cls_name).execute()
        if not cls.data:
            raise HTTPException(status_code=400, detail=f"Class {cls_name} not found")
        cls_id = cls.data[0]["id"]

        for subj_name in subjects:
            # Get subject ID
            subj = supabase.table("subject").select("id").eq("name", subj_name).execute()
            if not subj.data:
                raise HTTPException(status_code=400, detail=f"Subject {subj_name} not found")
            subj_id = subj.data[0]["id"]

            # Find or create cour (classe + subject combination)
            cour = supabase.table("cour").select("id").eq("classe_id", cls_id).eq("subject_id", subj_id).execute()
            if cour.data:
                cour_id = cour.data[0]["id"]
            else:
                c_res = supabase.table("cour").insert({
                    "classe_id": cls_id,
                    "subject_id": subj_id
                }).execute()
                cour_id = c_res.data[0]["id"]

            # Associate professor with cour
            supabase.table("prof_class_cour").insert({
                "prof_id": prof_id,
                "cour_id": cour_id
            }).execute()

# -----------------------------
# GET ALL USERS (for Admin table)
# -----------------------------


@router.get("/", response_model=List[UserListResponse])
async def get_all_users():
    # Only select columns that exist in your users table
    users = supabase.table("users").select(
        "id, nom, email, role, classe_id, photo_url, cin, telephone"
    ).execute().data

    enhanced = []
    for user in users:
        classes_info = ""

        if user["role"] == "Student" and user.get("classe_id"):
            # Get class name for students
            cls = supabase.table("classe").select("name").eq("id", user["classe_id"]).execute()
            if cls.data:  # ✅ Fixed syntax
                classes_info = cls.data[0]["name"]
            else:
                classes_info = ""

        elif user["role"] == "Professor":
            # For professors, get classes from prof_class_cour → cour → classe
            try:
                # Get all cour records for this professor
                prof_cours = supabase.table("prof_class_cour").select(
                    "cour!inner(classe!inner(name))"
                ).eq("prof_id", user["id"]).execute()

                if prof_cours.data:  # ✅ Fixed syntax
                    # Extract unique class names
                    class_names = list({item["cour"]["classe"]["name"] for item in prof_cours.data})
                    classes_info = class_names
                else:
                    classes_info = []
            except Exception as e:
                print(f"Error fetching professor classes: {e}")
                classes_info = []

        photo_url = user.get("photo_url")
        if photo_url:
            # Remove trailing ? and any whitespace
            clean_avatar = re.sub(r'\?\s*$', '', photo_url.strip())
        else:
            clean_avatar = None

        enhanced.append(UserListResponse(
            id=user["id"],
            nom=user["nom"],
            email=user["email"],
            role=user["role"],
            avatar=clean_avatar,
            classes=classes_info
        ))

    return enhanced

# -----------------------------
# GET USER BY ID
# -----------------------------


@router.get("/{user_id}", response_model=UserResponse)
async def get_user_by_id(user_id: int = Path(..., gt=0)):
    res = supabase.table("users").select("*").eq("id", user_id).execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="User not found")

    raw_user = res.data[0]

    classe_name = ""
    if raw_user.get("classe_id"):
        cls = supabase.table("classe").select("name").eq("id", raw_user["classe_id"]).execute()
        if cls.data:
            classe_name = cls.data[0]["name"]

    classes_list = []
    subjects_list = []

    if raw_user["role"] == "Professor":
        # Get all cour records for this professor
        prof_cours = supabase.table("prof_class_cour").select(
            "cour!inner(classe!inner(name), subject!inner(name))"
        ).eq("prof_id", user_id).execute()

        if prof_cours.data:
            class_names = []
            subject_names = []
            for item in prof_cours.data:
                class_names.append(item["cour"]["classe"]["name"])
                subject_names.append(item["cour"]["subject"]["name"])
            # Remove duplicates
            classes_list = list(set(class_names))
            subjects_list = list(set(subject_names))

    user_clean = {
        "id": raw_user["id"],
        "nom": raw_user["nom"],
        "email": raw_user["email"],
        "role": raw_user["role"],
        "classe_id": classe_name,
        "photo_url": raw_user.get("photo_url"),
        "cin": raw_user.get("cin"),
        "telephone": raw_user.get("telephone"),
        "classes": classes_list if raw_user["role"] == "Professor" else [],
        "subjects": subjects_list if raw_user["role"] == "Professor" else []
    }

    return UserResponse(**user_clean)

# -----------------------------
# CREATE USER
# -----------------------------


@router.post("/create", response_model=UserResponse)
async def create_user(
    nom: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    role: str = Form(...),
    cin: Optional[str] = Form(None),
    telephone: Optional[str] = Form(None),
    classe_id: Optional[str] = Form(None),  # This is class name for students
    classes: Optional[str] = Form("[]"),
    subjects: Optional[str] = Form("[]"),
    photo: Optional[UploadFile] = File(None)
):
    # Hash password
    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

    # Upload photo if exists
    photo_url = None
    if photo:
        try:
            photo_url = upload_avatar(photo)
        except Exception as e:
            raise HTTPException(status_code=500, detail="Failed to upload avatar")

    # Prepare base data (only existing columns in users table)
    data = {
        "nom": nom,
        "email": email,
        "password": hashed,
        "role": role,
        "cin": cin,
        "telephone": telephone,
        "photo_url": photo_url
    }

    # Handle role-specific fields
    if role.lower() == "student":
        if not classe_id:
            raise HTTPException(status_code=400, detail="Class is required for students")

        # Resolve class name to ID
        cls = supabase.table("classe").select("id").eq("name", classe_id).execute()
        if not cls.data:
            raise HTTPException(status_code=400, detail="Class not found")
        data["classe_id"] = cls.data[0]["id"]

        # Insert user
        res = supabase.table("users").insert(data).execute()
        user_id = res.data[0]["id"]

    elif role.lower() == "professor":
        # Insert user without classe_id
        res = supabase.table("users").insert(data).execute()
        user_id = res.data[0]["id"]

        # Parse and assign courses
        classes_list = json.loads(classes) if classes else []
        subjects_list = json.loads(subjects) if subjects else []

        if classes_list and subjects_list:
            await assign_professor_courses_db(user_id, classes_list, subjects_list)

    else:
        # Admin or other roles
        res = supabase.table("users").insert(data).execute()
        user_id = res.data[0]["id"]

    return await get_user_by_id(user_id)

# -----------------------------
# UPDATE USER
# -----------------------------


@router.put("/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: int,
    nom: Optional[str] = Form(None),
    email: Optional[str] = Form(None),
    password: Optional[str] = Form(None),
    role: Optional[str] = Form(None),
    cin: Optional[str] = Form(None),
    telephone: Optional[str] = Form(None),
    classe_id: Optional[str] = Form(None),
    classes: Optional[str] = Form("[]"),
    subjects: Optional[str] = Form("[]"),
    photo: Optional[UploadFile] = File(None)
):
    # Get current user to know their role
    current_user = supabase.table("users").select("role").eq("id", user_id).execute()
    if not current_user.data:
        raise HTTPException(status_code=404, detail="User not found")

    current_role = current_user.data[0]["role"]

    # Upload photo if exists
    photo_url = None
    if photo:
        photo_url = upload_avatar(photo)

    # Prepare update data - ALWAYS include personal info
    update_data = {}

    # Hash password if provided
    if password:
        update_data["password"] = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

    # Add personal fields that should always be updatable
    if nom is not None:
        update_data["nom"] = nom
    if email is not None:
        update_data["email"] = email
    if cin is not None:
        update_data["cin"] = cin
    if telephone is not None:
        update_data["telephone"] = telephone
    if photo_url is not None:
        update_data["photo_url"] = photo_url
    if role is not None:
        update_data["role"] = role

    # Handle role-specific updates
    final_role = role if role is not None else current_role
    update_data["role"] = final_role

    if final_role.lower() == "student":
        if classe_id is None and current_role.lower() != "student":
            raise HTTPException(status_code=400, detail="Class is required for students")
        if classe_id:
            # Resolve class name to ID
            cls = supabase.table("classe").select("id").eq("name", classe_id).execute()
            if not cls.data:
                raise HTTPException(status_code=400, detail="Class not found")
            update_data["classe_id"] = cls.data[0]["id"]
        else:
            update_data["classe_id"] = None

    elif final_role.lower() == "professor":
        # Handle professor course assignments
        classes_list = json.loads(classes) if classes else []
        subjects_list = json.loads(subjects) if subjects else []

        if classes_list and subjects_list:
            # First, delete existing professor courses
            supabase.table("prof_class_cour").delete().eq("prof_id", user_id).execute()
            # Then assign new ones
            await assign_professor_courses_db(user_id, classes_list, subjects_list)

        # Professors should have null classe_id
        update_data["classe_id"] = None

    else:
        # For admin or other roles
        update_data["classe_id"] = None

    # ✅ CRITICAL: Always update the users table with personal info
    supabase.table("users").update(update_data).eq("id", user_id).execute()
    return await get_user_by_id(user_id)

# -----------------------------
# DELETE USER
# -----------------------------


@ router.delete("/{user_id}")
async def delete_user(user_id: int):
    # Delete associated professor courses first (if any)
    supabase.table("prof_class_cour").delete().eq("prof_id", user_id).execute()

    # Delete user
    res = supabase.table("users").delete().eq("id", user_id).execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="User not found")
    return {"detail": "User deleted successfully"}
