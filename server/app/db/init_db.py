from app.db.database import Base, engine

# Import all models
from app.models.user import User

Base.metadata.create_all(bind=engine)    #"Look at all models that inherit from Base and create their tables in MySQL."

print("✅ Database tables created successfully!")