from fastapi import FastAPI
from app.api.v1.auth import router as auth_router

app = FastAPI()
app.include_router(auth_router)


@app.get("/")  #Decorator
def root():
    return {
        "message": "Welcome to CureNovix Hospital Management System API"
    }


    