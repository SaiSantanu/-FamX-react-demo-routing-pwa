import React from 'react'
import { useNavigate } from 'react-router-dom'

const Services = () => {
  const navi = useNavigate();
  return (
    <>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Our Services 🏢</h1>
        <p>Welcome to the Services page!</p>
      </div>
      <div className="nav-buttons">
        <button id="prev" onClick={() => navi("/about")}>⬅️</button>
        <button id='next' onClick={() => navi("/contact")}>➡️</button>
      </div>
      
    </>
  )
}

export default Services
