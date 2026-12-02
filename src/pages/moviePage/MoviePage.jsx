import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./MoviePage.css";
import {
  getMoviePage,
  getMovieTrailerUrl,
  IMAGE_BASE_URL,
  BACKDROP_BASE_URL,
} from "../../services/tmdb.service";

export const MoviePage = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMovieData = async () => {
      setIsLoading(true);
      try {
        const [details, trailer] = await Promise.all([
          getMoviePage(movieId),
          getMovieTrailerUrl(movieId),
        ]);
        setMovie(details);
        setTrailerUrl(trailer);
      } catch (err) {
        toast.error(err.message || "Failed to load movie details");
      } finally {
        setIsLoading(false);
      }
    };

    loadMovieData();
  }, [movieId]);

  if (isLoading) {
    return (
      <div className="movie-page movie-page-loading">
        <div className="loader-spinner" />
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="movie-page">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back to Catalog
        </button>
        <p className="empty-message">Movie not found.</p>
      </div>
    );
  }

  const fallbackPoster = ["https://", "://placeholder.com"].join("");
  const posterUrl = movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : fallbackPoster;
  const backdropUrl = movie.backdrop_path ? `${BACKDROP_BASE_URL}${movie.backdrop_path}` : null;

  return (
    <div className="movie-page">
      {backdropUrl && (
        <div
          className="movie-backdrop"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}

      <div className="movie-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="movie-details-card">
          <img src={posterUrl} alt={movie.title} className="movie-details-poster" />

          <div className="movie-details-content">
            <h1 className="movie-details-title">
              {movie.title}{" "}
              {movie.release_date && (
                <span className="movie-details-year">
                  ({movie.release_date.slice(0, 4)})
                </span>
              )}
            </h1>

            {movie.tagline && <p className="movie-tagline">«{movie.tagline}»</p>}

            <div className="movie-meta">
              <span className="meta-badge">⭐ {movie.vote_average?.toFixed(1)}</span>
              {movie.runtime > 0 && <span className="meta-badge">⏱ {movie.runtime} min</span>}
              {movie.release_date && <span className="meta-badge">📅 {movie.release_date}</span>}
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="movie-genres">
                {movie.genres.map((g) => (
                  <span key={g.id} className="genre-chip">
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <div className="movie-overview">
              <h3>Overview</h3>
              <p>{movie.overview || "No description available for this movie."}</p>
            </div>

            {trailerUrl ? (
              <a
                href={trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="watch-btn"
              >
                ▶ Watch Trailer
              </a>
            ) : (
              <button className="watch-btn watch-btn--disabled" disabled>
                Trailer Unavailable
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
