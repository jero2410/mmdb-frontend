import type { Movie } from "../types/movie.types";
import { MovieCard } from "../components/MovieCard";
import { useFetch } from "../hooks/useFetch";
import { MovieSearch } from "../components/MovieSearch";
export function MovieListScreen() {
  const state = useFetch<Movie[]>("http://localhost:3000/movies");
  

  if (state.status === "loading") {
    return <p className="loading">Loading movies...</p>;
  }
  if (state.status === "error") {
    return <p className="error">{state.status}</p>;
  }

  if (state.status === "ready") {
    return (
      <div className="movieContainer">
        <div>
          <h2>Movies List</h2>
          <MovieSearch />
        </div>
        <ul className="movieList" style={{ listStyleType: "none", padding: 0 }}>
          {state.data.map((movie) => (
            <li key={movie.id} className="movieItem">
              <MovieCard movie={movie} />
              <br />
              <hr />
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
