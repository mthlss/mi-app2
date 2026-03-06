from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models, schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/users/", response_model=schemas.UserResponse)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = models.User(email=user.email, password=user.password)

    db.add(db_user)
    db.commit()          # ← this must have ()
    db.refresh(db_user)

    return db_user

@app.get("/user/")
def get_users(db: Session = Depends(get_db)):
    return db.query(models.User).all()