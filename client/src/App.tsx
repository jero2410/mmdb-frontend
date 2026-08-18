import "./App.css";
import { MovieDetails } from "./components/movieDetails";
import { MainScreen } from "./screens/MainScreen";
import { MovieListScreen } from "./screens/movieListScreen";
import { Route, Routes } from "react-router";

export default function App() {
  return (
    <div>
      <header
        style={{
          color: "rebeccapurple",
          fontSize: "32px",
          fontWeight: 700,
          backgroundColor: "beige",
          margin: "5px",
        }}
      >
        JERO'S MMDB
      </header>
      <Routes>
        <Route path="/" element={<MainScreen />} />
        <Route path="/Movies" element={<MovieListScreen />} />
        <Route path="/Movies/:id" element={<MovieDetails />} />
      </Routes>
    </div>
  );
}
