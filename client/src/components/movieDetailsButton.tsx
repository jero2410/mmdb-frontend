import { Link, useParams } from "react-router";

export const movieDetailsButton = () => {
  const params = useParams();
  return <Link to={`/movies/${params.id}`}>Show Details</Link>;
};
