# models/schemas.py
from pydantic import BaseModel
from typing import Optional, List, Union

# --- Auth ---


class LoginSchema(BaseModel):
    email: str
    password: str


# models/schemas.py
class UserResponse(BaseModel):
    id: int
    nom: str
    email: str
    role: str
    classe_id: Optional[str] = None  # ← now it's str (class name), not int
    photo_url: Optional[str] = None
    cin: Optional[str] = None
    telephone: Optional[str] = None
    classes: List[str] = []      # ✅ Add this
    subjects: List[str] = []     # ✅ Add this

    class Config:
        from_attributes = True  # or orm_mode = True in older Pydantic

# --- Users ---


class UserCreate(BaseModel):
    nom: str
    email: str
    cin: Optional[str] = None
    telephone: Optional[str] = None
    password: str
    role: str
    classe_id: Optional[str] = None  # Peut être nom ou ID
    classes: List[str] = []
    subjects: List[str] = []


class UserListResponse(BaseModel):
    id: int
    nom: str
    email: str
    role: str
    avatar: Optional[str] = None
    classes: Union[str, List[str]] = ""  # ← Accepts string OR list


# models/schemas.py
class ProfessorStudentResponse(BaseModel):
    id: int
    nom: str
    email: str
    classe: str
    subject: str
    avatar: Optional[str] = None
