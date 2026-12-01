import {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {toast} from "react-toastify";
import "./HomePage.css";
import {userLogout} from "../../services/user.service";
import {getMovies} from "../../services/tmdb.service";
import {MovieCard} from "../../components/MovieCard/MovieCard";
import {MovieSkeleton} from "../../components/MovieSkeleton/MovieSkeleton";

export const HomePage = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      setIsLoading(true);
      try {
        const data = await getMovies({page: 1});
        setMovies(data.results || []);
      } catch (err) {
        toast.error(err.message || "Failed to load movies");
      } finally {
        setIsLoading(false);
      }
    };

    loadMovies();
  }, []);

  const handleLogout = () => {
    userLogout();
    navigate("/login", {replace: true});
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Movie Catalog</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <div className="movies-grid">{isLoading ? Array.from({length: 10}).map((_, index) => <MovieSkeleton key={index} />) : movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div>
    </div>
  );
};
