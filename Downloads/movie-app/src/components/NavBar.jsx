import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav style={{ padding: "1rem", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ marginRight: "1rem", color: "white" }}>홈</Link>
      <Link to="/details" style={{ color: "white" }}>상세보기</Link>
    </nav>
  );
};

export default NavBar;
