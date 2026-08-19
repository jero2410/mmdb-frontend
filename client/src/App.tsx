import "./App.css";
import { MovieDetails } from "./components/MovieDetails";
import { MainScreen } from "./screens/MainScreen";
import { MovieListScreen } from "./screens/MovieListScreen";
import { Route, Routes } from "react-router";
import { Header } from "./components/Header";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<MainScreen />} />
        <Route path="/Movies" element={<MovieListScreen />} />
        <Route path="/Movies/:id" element={<MovieDetails />} />
      </Routes>
    </>
  );
}
