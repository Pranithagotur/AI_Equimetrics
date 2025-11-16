from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import os

app = FastAPI()

# Allow frontend access (Vite uses port 5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/upload-dataset/")
async def upload_dataset(file: UploadFile = File(...)):
    # Validate extension
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed")

    # Save file
    file_location = f"uploads/{file.filename}"
    with open(file_location, "wb") as f:
        f.write(await file.read())

    # Read CSV with encoding fallback
    try:
        df = pd.read_csv(file_location, encoding="utf-8")
    except UnicodeDecodeError:
        df = pd.read_csv(file_location, encoding="latin1")

    return {"message": "File uploaded successfully", "rows": len(df)}
