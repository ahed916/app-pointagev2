# utils/storage.py
import uuid
import os
from fastapi import UploadFile, HTTPException
from supabase_client import supabase


def upload_avatar(file: UploadFile, filename_prefix="avatar") -> str:
    try:
        bucket = os.getenv("SUPABASE_STORAGE_BUCKET", "avatars")
        ext = file.filename.split(".")[-1]
        key = f"{filename_prefix}_{uuid.uuid4().hex}.{ext}"
        file_bytes = file.file.read()

        # Upload file
        storage = supabase.storage
        response = storage.from_(bucket).upload(key, file_bytes)

        # Check if upload was successful
        if not response:
            raise HTTPException(status_code=500, detail="Failed to upload file to storage")

        # Construct public URL
        supabase_url = os.getenv("SUPABASE_URL")
        public_url = f"{supabase_url}/storage/v1/object/public/{bucket}/{key}"

        return public_url

    except Exception as e:
        print(f"Upload error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Storage upload failed: {str(e)}")
