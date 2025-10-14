import React from "react";
import { Routes, Route } from "react-router-dom"; // 라우팅을 위해 필요한 컴포넌트 import
import Layout from "./components/Layout";           // 공통 레이아웃 컴포넌트
import MovieDetail from "./pages/MovieDetail";     // 영화 상세 페이지 컴포넌트
import MovieCard from "./components/MovieCard";    // 영화 카드 컴포넌트
import movieListData from "./data/movieListData.json"; // 영화 목록 데이터(JSON)

const App = () => {
  return (
    // Layout 컴포넌트로 전체 페이지 공통 구조 적용
    <Layout>
      {/* Routes: 라우팅 경로 설정 */}
      <Routes>
        {/* 메인 페이지 경로 "/" */}
        <Route
          path="/"
          element={
            // 영화 카드들을 flex 박스로 나열
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {movieListData.map((movie) => (
                // 각 영화 데이터를 MovieCard 컴포넌트에 전달
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          }
        />
        {/* 영화 상세 페이지 경로 "/details" */}
        <Route path="/details" element={<MovieDetail />} />
      </Routes>
    </Layout>
  );
};

export default App; // App 컴포넌트 export
