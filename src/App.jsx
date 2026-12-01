import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import {AuthPage} from "./pages/authPage/authPage";
import {HomePage} from "./pages/homePage/HomePage";
import {MoviePage} from "./pages/moviePage/MoviePage";
import {ProtectedRoute} from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<AuthPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/movie/:movieId"
          element={
            <ProtectedRoute>
              <MoviePage />
            </ProtectedRoute>
          }
        />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}
