import React from "react";
import { useParams } from "react-router-dom";
import movieListData from "../data/movieListData.json";

const MovieDetail = () => {
  const { id } = useParams();
  const movie = movieListData.find((m) => m.id.toString() === id);

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <img src={movie.poster} alt={movie.title} />
    </div>
  );
};

export default MovieDetail;
