import React from "react";
import movieDetailData from "../data/movieDetailData.json";

const MovieDetail = () => {
  const baseUrl = "https://image.tmdb.org/t/p/w500";
  const movie = movieDetailData;

  return (
    <div>
      <h1>{movie.title}</h1>
      <img
        src={baseUrl + movie.poster_path}
        alt={movie.title}
        style={{ width: "300px" }}
      />
      <p>개봉일: {movie.release_date}</p>
      <p>러닝타임: {movie.runtime}분</p>
      <p>평점: {movie.vote_average}</p>
      <p>{movie.overview}</p>
      <ul>
        {movie.genres.map((genre) => (
          <li key={genre.id}>{genre.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default MovieDetail;
