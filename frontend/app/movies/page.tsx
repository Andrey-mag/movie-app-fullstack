async function getMovies() {
  const res = await fetch('http://127.0.0.1:8000/movies', {
    cache: 'no-store',
  });

  return res.json();
}

const MoviesPage = async () => {
  const movies = await getMovies();

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold text-yellow-400 mb-6">Movies</h1>

      <div className="grid grid-cols-3 gap-6">
        {movies.map(
          (movie: {
            id: number;
            title: string;
            year: number;
            rating: number;
          }) => (
            <div
              key={movie.id}
              className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 hover:scale-105 transition"
            >
              <h2 className="text-xl font-semibold mb-2">{movie.title}</h2>

              <p className="text-gray-400">Year: {movie.year}</p>

              <p className="text-yellow-400">⭐ {movie.rating}</p>
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default MoviesPage;
