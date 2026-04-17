import React from 'react'
import "./card.css"

const card = (props) => {
  return (
    <div className="card">
      <img
        src="https://mixingimages.in/wp-content/uploads/2024/01/Cute-Girl-Pic.jpg"
        alt="card"width={300}
      />
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  );
}

export default card
