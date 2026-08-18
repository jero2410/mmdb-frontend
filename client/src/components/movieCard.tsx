import type { Movie } from "../types/movie.types";
import { movieDetailsButton } from "./movieDetailsButton";

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div className="movieCard">
      <img src={movie.poster_url} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <p>{movie.release_year}</p>
      <movieDetailsButton />
    </div>
  );
}
