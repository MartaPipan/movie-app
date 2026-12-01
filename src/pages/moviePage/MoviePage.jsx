import { useParams, useNavigate } from "react-router-dom";

export const MoviePage = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ padding: "24px", color: "#fff" }}>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h1>Movie Details ID: {movieId}</h1>
    </div>
  );
};
