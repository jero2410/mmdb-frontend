import { useEffect, useState } from "react";
import type { Movie } from "../types/movie.types";
import { MovieCard } from "../components/movieCard";
import { MovieDetails } from "./movieDetails";

export function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:3000/movies");

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data: Movie[] = await response.json();
        setMovies(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return <p className="loading">Loading movies...</p>;
  }
  if (error) {
    return <p className="error">Error: {error}</p>;
  }

  return (
    <div className="movieContainer">
      {!selectedMovieId ? (
        <>
          <h2>Movies List</h2>
          <ul className="movieList" style={{ listStyleType: "none", padding: 0 }}>
            {movies.map((movie) => (
              <li key={movie.id} 
                className="movieItem" 
                onClick={() => setSelectedMovieId(movie.id)}
                style={{ cursor: 'pointer', margin: '5px 0' }}  
              >
                <MovieCard movie={movie} />
                <br />
                <hr />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div>
          <button 
            onClick={() => setSelectedMovieId(null)} 
            style={{ marginBottom: '15px', cursor: 'pointer' }}
          >
            Back
          </button>
          <MovieDetails movieID={selectedMovieId}/>
        </div>
      )}
    </div>
  );
}
