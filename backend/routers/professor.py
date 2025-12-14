# backend/routers/professor.py
from fastapi import APIRouter, HTTPException, Path, Request
from supabase_client import supabase
from typing import List
from models.schemas import ProfessorStudentResponse

router = APIRouter()

# Helper function to get professor ID from request


def get_professor_id_from_request(request: Request) -> int:
    professor_id_str = request.headers.get("X-Professor-ID")
    if not professor_id_str:
        raise HTTPException(status_code=400, detail="Professor ID required in X-Professor-ID header")

    try:
        return int(professor_id_str)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid professor ID")

# Helper function to verify student is in professor's classes


def is_student_in_professor_classes(professor_id: int, student_id: int) -> bool:
    try:
        # Get student's class
        student_res = supabase.table("users").select("classe_id").eq("id", student_id).eq("role", "Student").execute()
        if not student_res.data:
            return False

        student_classe_id = student_res.data[0]["classe_id"]
        if not student_classe_id:
            return False

        # Check if professor teaches this class
        prof_cours = supabase.table("prof_class_cour").select("cour_id").eq("prof_id", professor_id).execute()
        if not prof_cours.data:
            return False

        cour_ids = [item["cour_id"] for item in prof_cours.data]
        cours = supabase.table("cour").select("classe_id").in_("id", cour_ids).execute()

        for cour in cours.data:
            if cour["classe_id"] == student_classe_id:
                return True

        return False
    except Exception:
        return False

# ✅ FIXED: Accept professor_id as URL parameter


@router.get("/students/{professor_id}", response_model=List[ProfessorStudentResponse])
async def get_professor_students(professor_id: int = Path(..., gt=0)):
    # No more hardcoded ID - use the parameter
    prof_id = professor_id

    # Get all cour records for this professor
    prof_cours = supabase.table("prof_class_cour").select("cour_id").eq("prof_id", prof_id).execute()

    if not prof_cours.data:
        return []

    # Get all cour details
    cour_ids = [item["cour_id"] for item in prof_cours.data]
    cours = supabase.table("cour").select("id, classe_id, subject_id").in_("id", cour_ids).execute()

    if not cours.data:
        return []

    # Get class names
    classe_ids = list(set([cour["classe_id"] for cour in cours.data]))
    classes = supabase.table("classe").select("id, name").in_("id", classe_ids).execute()
    classe_map = {cls["id"]: cls["name"] for cls in classes.data}

    # Get subject names
    subject_ids = list(set([cour["subject_id"] for cour in cours.data]))
    subjects = supabase.table("subject").select("id, name").in_("id", subject_ids).execute()
    subject_map = {subj["id"]: subj["name"] for subj in subjects.data}

    # Get students for each course
    student_data = []
    for cour in cours.data:
        cour_id = cour["id"]
        classe_id = cour["classe_id"]
        subject_id = cour["subject_id"]

        classe_name = classe_map.get(classe_id, f"Class {classe_id}")
        subject_name = subject_map.get(subject_id, f"Subject {subject_id}")

        # Get students in this specific class
        students = supabase.table("users").select(
            "id, nom, email, photo_url"
        ).eq("classe_id", classe_id).eq("role", "Student").execute()

        for student in students.data:
            student_data.append({
                "id": student["id"],
                "nom": student["nom"],
                "email": student["email"],
                "classe": classe_name,
                "subject": subject_name,
                "avatar": student.get("photo_url")
            })

    return student_data

# Start a new pointage session


@router.post("/sessions", response_model=dict)
async def start_pointage_session(request: Request):
    professor_id = get_professor_id_from_request(request)
    res = supabase.table("pointage_sessions").insert({
        "professor_id": professor_id,
        "status": "active"
    }).execute()
    return {"session_id": res.data[0]["id"], "message": "Session started"}

# Mark student as present


@router.post("/attendance", response_model=dict)
async def mark_attendance(request: Request):
    professor_id = get_professor_id_from_request(request)
    data = await request.json()
    session_id = data.get("session_id")
    student_id = data.get("student_id")

    if not session_id or not student_id:
        raise HTTPException(status_code=400, detail="session_id and student_id are required")

    # Verify this student is in professor's classes
    if not is_student_in_professor_classes(professor_id, student_id):
        raise HTTPException(status_code=403, detail="Student not in your classes")

    # Mark as present (ignore duplicates)
    supabase.table("attendance").upsert({
        "session_id": session_id,
        "student_id": student_id
    }).execute()

    return {"message": "Student marked present"}

# Get active session


@router.get("/sessions/active", response_model=dict)
async def get_active_session(request: Request):
    professor_id = get_professor_id_from_request(request)
    res = supabase.table("pointage_sessions").select(
        "*").eq("professor_id", professor_id).eq("status", "active").execute()
    if res.data:
        return {"session_id": res.data[0]["id"]}
    return {"session_id": None}

# End session


@router.post("/sessions/{session_id}/end", response_model=dict)
async def end_pointage_session(session_id: int, request: Request):
    # Optional: Verify this session belongs to the professor
    professor_id = get_professor_id_from_request(request)

    # Verify session exists and belongs to professor
    session_check = supabase.table("pointage_sessions").select("id").eq(
        "id", session_id).eq("professor_id", professor_id).execute()
    if not session_check.data:
        raise HTTPException(status_code=404, detail="Session not found")

    supabase.table("pointage_sessions").update(
        {"status": "completed", "end_time": "now()"}).eq("id", session_id).execute()
    return {"message": "Session ended"}
