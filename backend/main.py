from fastapi import FastAPI
from sqlalchemy.orm import sessionmaker
from database import engine
from models import Base, Movie

app = FastAPI()

Base.metadata.create_all(bind=engine)

SessionLocal = sessionmaker(bind=engine)

@app.get("/movies")
def get_movies():
    session = SessionLocal()
    movies = session.query(Movie).all()
    session.close()

    return [
        {
            "id": m.id,
            "title": m.title,
            "description": m.description,
            "year": m.year,
            "rating": m.rating,
        }
        for m in movies
    ]

@app.post("/movies")
def create_movie(movie: dict):
    session = SessionLocal()

    new_movie = Movie(
        title=movie.get("title"),
        description=movie.get("description"),
        year=movie.get("year"),
        rating=movie.get("rating"),
    )

    session.add(new_movie)
    session.commit()
    session.refresh(new_movie)
    session.close()

    return {
        "message": "Movie created",
        "id": new_movie.id
    }