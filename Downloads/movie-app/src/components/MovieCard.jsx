import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const baseUrl = "https://image.tmdb.org/t/p/w500";

  return (
    <div
      onClick={() => navigate("/details")}
      style={{
        cursor: "pointer",
        width: "200px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <img
        src={baseUrl + movie.poster_path}
        alt={movie.title}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />
      <h3>{movie.title}</h3>
      <p> {movie.vote_average}</p>
    </div>
  );
};

export default MovieCard;
