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
        <Route path="/details" element={<MovieDetail />} />
      </Routes>
    </Layout>
  );
};

export default App;
