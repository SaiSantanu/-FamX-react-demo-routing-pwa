import React from 'react'
import { useNavigate } from "react-router-dom";
import { useContext } from 'react';
import { ThemeProvider, ThemeContext  } from '../components/Theme';



const About = () => {
  const theme = useContext(ThemeContext);
  const navi = useNavigate();
  return (
    <>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>About FamX 🧐</h1>
        <p>Welcome to the About page!</p>
      </div>

      <div style={{ padding: '20px', textAlign: 'center' }} >
        <p>Theme: {theme}</p>
      </div>

      <div className="nav-buttons">
        <button id='prev' onClick={() => navi("/")}>⬅️</button>
        <button id='next' onClick={() => navi("/services")}>➡️</button>
      </div>

    </>
  )
}

export default About
