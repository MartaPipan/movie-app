import "./MovieSkeleton.css";

export const MovieSkeleton = () => {
  return (
    <div className="movie-card">
      <div className="skeleton-poster" />
      <div className="movie-info">
        <div className="skeleton-title" />
        <div className="skeleton-year" />
      </div>
    </div>
  );
};
