import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import MovieDetail from "./pages/MovieDetail";
import MovieCard from "./components/MovieCard";
import movieListData from "./data/movieListData.json";

const App = () => {
  return (
    <Layout>
      <Routes>
        {/* 메인 페이지: MovieCard 목록 }
        <Route
          path="/"
          element={
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {movieListData.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          }
        />
        {/* 상세 페이지 */}
        <Route path="/details/:id" element={<MovieDetail />} />
      </Routes>
    </Layout>
  );
};

export default App;
