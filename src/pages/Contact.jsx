import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
  const navi = useNavigate();
  return (

    <>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Contact Us 📞</h1>
        <p>Welcome to the Contact page!</p>
      </div>
      <div className="nav-buttons">
        <button id="prev" onClick={() => navi("/services")}>⬅️</button>
      </div>
    </>
  )
}

export default Contact
