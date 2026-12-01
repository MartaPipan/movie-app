import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import "./HomePage.css";
import { userLogout } from "../../services/user.service";
import { getMovies, getGenres } from "../../services/tmdb.service";
import { MovieCard } from "../../components/MovieCard/MovieCard";
import { MovieSkeleton } from "../../components/MovieSkeleton/MovieSkeleton";
import { Filter } from "../../components/Filter/Filter";
import { Pagination } from "../../components/Pagination/Pagination";

export const HomePage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Читаємо поточні значення фільтрів і сторінки прямо з URL
  const filters = {
    genre: searchParams.get("genre") || "",
    year: searchParams.get("year") || "",
    rating: searchParams.get("rating") || "",
    keyword: searchParams.get("keyword") || "",
    sort: searchParams.get("sort") || "popularity.desc",
    page: Number(searchParams.get("page")) || 1,
  };

  // 1. Завантажуємо список жанрів один раз при відкритті сторінки
  useEffect(() => {
    getGenres()
      .then((list) => setGenres(list))
      .catch(() => toast.error("Failed to load genres"));
  }, []);

  // 2. Завантажуємо фільми щоразу, коли змінюється URL (фільтри або сторінка)
  useEffect(() => {
    const loadMovies = async () => {
      setIsLoading(true);
      try {
        const data = await getMovies({
          page: filters.page,
          genre: filters.genre,
          year: filters.year,
          rating: filters.rating,
          keyword: filters.keyword,
          sortBy: filters.sort,
        });
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (err) {
        toast.error(err.message || "Failed to load movies");
      } finally {
        setIsLoading(false);
      }
    };

    loadMovies();
  }, [searchParams]);

  // Зміна будь-якого фільтра (скидає сторінку на 1 і записує в URL)
  const handleFilterChange = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }
    nextParams.set("page", "1");
    setSearchParams(nextParams);
  };

  // Скидання фільтрів
  const handleResetFilters = () => {
    setSearchParams({});
  };

  // Перемикання сторінки пагінації з плавним скролом наверх
  const handlePageChange = (newPage) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(newPage));
    setSearchParams(nextParams);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    userLogout();
    navigate("/login", { replace: true });
  };
    const renderMoviesContent = () => {
    if (isLoading) {
      return (
        <div className="movies-grid">
          {Array.from({ length: 12 }).map((_, index) => (
            <MovieSkeleton key={index} />
          ))}
        </div>
      );
    }

    if (movies.length === 0) {
      return (
        <p className="empty-message">
          No movies found matching your filters.
        </p>
      );
    }

    return (
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    );
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Movie Catalog</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <Filter
        genres={genres}
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {renderMoviesContent()}

      {!isLoading && (
        <Pagination
          currentPage={filters.page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};