const BASE_URL = ["https://", "api.themoviedb.org/3"].join("");
export const IMAGE_BASE_URL = ["https://", "image.tmdb.org/t/p/w500"].join("");
export const BACKDROP_BASE_URL = ["https://", "image.tmdb.org/t/p/original"].join("");

//  для виконання авториз запитів
const fetchFromTMDB = async (endpoint, params = {}) => {
  const token = localStorage.getItem("jwtToken");

  if (!token) {
    throw new Error("No JWT token found. Please log in.");
  }

  // URL із параметрами запиту (?page=1&sort_by=...)
  const url = new URL(`${BASE_URL}${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.append(key, value);
    }
  });

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  return response.json();
};

// список жанрів для випадаючого списку
export const getGenres = async () => {
  const data = await fetchFromTMDB("/genre/movie/list", { language: "en-US" });
  return data.genres || [];
};

// Пошук ID ключового слова за текстом (для фільтра Keyword)
export const searchKeywordId = async (query) => {
  if (!query || !query.trim()) return "";
  const data = await fetchFromTMDB("/search/keyword", { query: query.trim() });
  return data.results && data.results.length > 0 ? data.results[0].id : "0";
};

//  фільми з урахуванням усіх фільтрів, сортув. пагінації
export const getMovies = async ({
  page = 1,
  genre = "",
  year = "",
  rating = "",
  keyword = "",
  sortBy = "popularity.desc",
}) => {
  let keywordId = "";
  if (keyword) {
    keywordId = await searchKeywordId(keyword);
  }

  return fetchFromTMDB("/discover/movie", {
    language: "en-US",
    include_adult: false,
    page,
    with_genres: genre,
    primary_release_year: year,
    "vote_average.gte": rating,
    "vote_count.gte": rating ? 50 : undefined,
    with_keywords: keywordId,
    sort_by: sortBy,
  });
};

//інформацію про фільм за ID
export const getMoviePage = async (movieId) => {
  return fetchFromTMDB(`/movie/${movieId}`, { language: "en-US" });
};

// трейлер фільму для кнопки Watch
export const getMovieTrailerUrl = async (movieId) => {
  const data = await fetchFromTMDB(`/movie/${movieId}/videos`, { language: "en-US" });
  const videos = data.results || [];

  const trailer =
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
    videos.find((v) => v.site === "YouTube");

  const youtubeBase = ["https://", "://youtube.com"].join("");
  return trailer ? `${youtubeBase}${trailer.key}` : null;
};
