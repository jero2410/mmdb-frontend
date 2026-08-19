import type { Movie } from "../types/movie.types";
import { Link } from "react-router";

export function MovieCard({ movie }: { movie: Movie }) {

  return (
    <div className="movieCard">
      <img src={movie.poster_url} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <p>{movie.release_year}</p>
      <Link
        to={`/movies/${movie.id}`}
        style={{
          textDecoration: "none",
          color: "#282525",
          backgroundColor: "#b8b0b0",
        }}
      >
        Show Details
      </Link>
            <input type="checkbox" onChange={() => onToggle(movie.id)} />

    </div>
  );
}
