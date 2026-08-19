import { Link } from "react-router"

export const MainScreen = () => {
    return (
    <>
    <h1>Welcome to my MMDB</h1>
    <Link
        to={"/movies/"}
        style={{ textDecoration: "none", color: "#dcd3d3" }}
      >
        Show Movies
      </Link>
    </>)
}