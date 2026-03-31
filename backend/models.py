from sqlalchemy.orm import declarative_base
from sqlalchemy import Column, Integer, String, Float, Text, TIMESTAMP
from sqlalchemy.sql import func

Base = declarative_base()

class Movie(Base):
    __tablename__ = "movies"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255))
    description = Column(Text)
    year = Column(Integer)
    rating = Column(Float)
    created_at = Column(TIMESTAMP, server_default=func.now())