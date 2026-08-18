import type { Movie } from "../types/movie.types";
import { formatMinutes } from "../utils/timeFormatter";
import { useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";

export function MovieDetails() {
  const params  = useParams();
  const state = useFetch<Movie>(`http://localhost:3000/movies/${params.id}`)
  

  if (state.status === "loading") {
    return <p className="loading">Loading movie details...</p>;
  }
  if (state.status === "error") {
    return <p className="error">Error: {state.status}</p>;
  }
  if (!state.data) {
    return <div>No movie found</div>;
  }

  return (
    <div className="movieDetails">
      <h1>{state.data.title}</h1>
      <img src={state.data.poster_url} alt={`${state.data.title} poster`} />
      <p>
        <strong>Release Year:</strong> {state.data.release_year}
      </p>
      <p>
        <strong>Duration:</strong> {formatMinutes(state.data.runtime_minutes)} 
      </p>
      <p><strong>Description: </strong>{state.data.overview}</p>
    </div>
  );
}
