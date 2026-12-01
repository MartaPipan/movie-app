import { useNavigate } from "react-router-dom";
import { IMAGE_BASE_URL } from "../../services/tmdb.service";
import "./MovieCard.css";

export const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const fallbackPoster = ["https://", "://placeholder.com"].join("");
  const posterUrl = movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : fallbackPoster;

  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "0.0";

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <div className="movie-poster-wrapper">
        <img src={posterUrl} alt={movie.title} className="movie-poster" loading="lazy" />
        <span className="movie-rating">⭐ {rating}</span>
      </div>
      <div className="movie-info">
        <h3 className="movie-title" title={movie.title}>
          {movie.title}
        </h3>
        <span className="movie-year">{releaseYear}</span>
      </div>
    </div>
  );
};
