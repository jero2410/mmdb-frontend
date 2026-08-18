import type { Movie } from "../types/movie.types";
import { MovieCard } from "../components/movieCard";
import { useFetch } from "../hooks/useFetch";

export function MovieListScreen() {
  const state = useFetch<Movie[]>("http://localhost:3000/movies");

  if (state.status === "loading") {
    return <p className="loading">Loading movies...</p>;
  }
  if (state.status === "error") {
    return <p className="error">{state.status}</p>;
  }

  if (state.status === "ready")
    return (
      <div className="movieContainer">
            <h2>Movies List</h2>
            <ul
              className="movieList"
              style={{ listStyleType: "none", padding: 0 }}
            >
              {state.data.map((movie) => (
                <li
                  key={movie.id}
                  className="movieItem"
                  // onClick={() => setSelectedMovieId(movie.id)}
                  style={{ cursor: "pointer", margin: "5px 0" }}
                >
                  <MovieCard movie={movie} />
                  <br />
                  <hr />
                </li>
              ))}
            </ul>
      </div>
    );
}