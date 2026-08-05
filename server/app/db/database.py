from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "mysql+pymysql://root:1408%40ank.in%23@localhost:3306/curenovix"


engine = create_engine(
    DATABASE_URL,
    echo=True           #Whenever SQLAlchemy runs SQL, it prints it in the terminal.
)

SessionLocal = sessionmaker(
    autocommit=False,       #Nothing is saved automatically. 
    autoflush=False,        #Changes are not sent automatically before every query.
    bind=engine             #Connect this session to our database engine
)

Base = declarative_base()   #Think of it as the parent of all tables.