# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import users, auth, professor

app = FastAPI(title="App-Pointage API")

# ✅ CORS middleware MUST come FIRST
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # ✅ Be specific instead of "*"
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Routers come AFTER middleware
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(professor.router, prefix="/api/professor", tags=["Professor"])


@app.get("/")
def root():
    return {"status": "ok"}
