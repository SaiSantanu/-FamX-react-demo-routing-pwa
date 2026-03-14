import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./page-button.css"


const Home = () => {
  const navi = useNavigate();
  return (
    <>
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Welcome to FamX 🦁</h1>
        <p>This is the home page.</p>
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Link to="/class">
          <button style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>Class content</button>
        </Link>
      </div>
      <div className="nav-buttons">
        <button id="next" onClick={() => navi("/about")}>➡️</button>
      </div>

      <div className="button" >
        <Link to="/user">
          <button>View Users</button>
        </Link>
        <Link to="/photos">
          <button>View Photos</button>
        </Link>
      </div>

    </>

  );
};

export default Home;