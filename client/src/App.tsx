import { useEffect, useState } from 'react'
import './App.css'

function MovieList(){
  const [movies, setMovies] = useState([]);


  useEffect(() => {
    const fetchMovies = () => {
      const response = fetch("http://localhost:3000/movies/");
      const data = response.json();
      setMovies(data);
    };
    fetchMovies();
  },[])

  console.log(movies);

  return (
    <p>{}</p>
  )
}



function App() {
  return(
  <MovieList />
  )
}

export default App
