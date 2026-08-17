import { useEffect, useState } from "react";
import type { Movie } from "../types/movie.types";
import { formatMinutes } from "../utils/timeFormatter";

export function MovieDetails({ movieID }: { movieID: number }) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!movieID) {
      return;
    }

    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`http://localhost:3000/movies/${movieID}`);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data: Movie = await response.json();
        setMovie(data);
      } catch (err: any) {
        // FIXED: Added type for TypeScript catch block
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieID]);

  if (loading) {
    return <p className="loading">Loading movie details...</p>;
  }
  if (error) {
    return <p className="error">Error: {error}</p>;
  }
  if (!movie) {
    return <div>No movie found</div>;
  }

  return (
    <div className="movieDetails">
      <h1>{movie.title}</h1>
      <img src={movie.poster_url} alt={`${movie.title} poster`} />
      <p>
        <strong>Release Year:</strong> {movie.release_year}
      </p>
      <p>
        <strong>Duration:</strong> {formatMinutes(movie.runtime_minutes)} 
      </p>
      <p><strong>Description: </strong>{movie.overview}</p>
    </div>
  );
}
