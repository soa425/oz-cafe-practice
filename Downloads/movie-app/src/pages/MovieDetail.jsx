import React from "react";
import movieDetailData from "../data/movieDetailData.json"; // 영화 상세 정보를 담은 JSON 데이터 import

const MovieDetail = () => {
  const baseUrl = "https://image.tmdb.org/t/p/w500"; // TMDB 이미지 기본 URL
  const movie = movieDetailData; // JSON 데이터에서 영화 정보 가져오기

  return (
    <div>
      <h1>{movie.title}</h1> {/* 영화 제목 출력 */}
      <img
        src={baseUrl + movie.poster_path} // 영화 포스터 이미지 URL
        alt={movie.title}                 // 이미지 alt 속성
        style={{ width: "300px" }}        // 이미지 크기 지정
      />
      <p>개봉일: {movie.release_date}</p> /* 개봉일 출력 */
      <p>러닝타임: {movie.runtime}분</p> /* 러닝타임 출력 */
      <p>평점: {movie.vote_average}</p>  /* 영화 평점 출력 */
      <p>{movie.overview}</p>             /* 영화 줄거리 출력 */
      <ul>
        {movie.genres.map((genre) => (
          <li key={genre.id}>{genre.name}</li> /* 영화 장르 목록 출력 */
        ))}
      </ul>
    </div>
  );
};

export default MovieDetail; // MovieDetail 컴포넌트 export
