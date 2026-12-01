import { useState, useEffect } from "react";
import "./Filter.css";

//список років від поточного до 1950
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: currentYear - 1949 }, (_, i) => String(currentYear - i));

const RATINGS = [
  { value: "", label: "All Ratings" },
  { value: "6.0", label: "6.0+ Good" },
  { value: "7.0", label: "7.0+ Great" },
  { value: "7.5", label: "7.5+ Acclaimed" },
  { value: "8.0", label: "8.0+ Masterpiece" },
];

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "primary_release_date.desc", label: "Newest Releases" },
];

export const Filter = ({ genres, filters, onFilterChange, onReset }) => {
  // Локальний стан для інпуту Keyword, щоб не робити запит на кожну літеру
  const [keywordInput, setKeywordInput] = useState(filters.keyword || "");

  // Синхронізуємо інпут, якщо фільтри скинули або натиснули "Назад" у браузері
  useEffect(() => {
    setKeywordInput(filters.keyword || "");
  }, [filters.keyword]);

  const handleKeywordSubmit = (e) => {
    e.preventDefault();
    onFilterChange("keyword", keywordInput.trim());
  };

  return (
    <div className="filter">  {/* вибір Genre*/}
    
      <div className="filter-group">
        <label className="filter-label">Genre</label>
        <select
          className="filter-control"
          value={filters.genre}
          onChange={(e) => onFilterChange("genre", e.target.value)}
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">                           {/* вибір за роком*/}
        <label className="filter-label">Release Year</label>
        <select
          className="filter-control"
          value={filters.year}
          onChange={(e) => onFilterChange("year", e.target.value)}
        >
          <option value="">All Years</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">                     {/* Rating */}
        <label className="filter-label">Rating</label>
        <select
          className="filter-control"
          value={filters.rating}
          onChange={(e) => onFilterChange("rating", e.target.value)}
        >
          {RATINGS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Sort By</label>
        <select
          className="filter-control"
          value={filters.sort}
          onChange={(e) => onFilterChange("sort", e.target.value)}
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Keyword */}
      <form className="filter-group filter-group--keyword" onSubmit={handleKeywordSubmit}>
        <label className="filter-label">Keyword</label>
        <div className="keyword-box">
          <input
            type="text"
            className="filter-control"
            placeholder="e.g. space, magic, hero..."
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
          />
          <button type="submit" className="filter-search-btn">
            Search
          </button>
        </div>
      </form>

      {/* очищення всіх фільтрів */}
      <div className="filter-actions">
        <button type="button" className="filter-reset-btn" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
};
