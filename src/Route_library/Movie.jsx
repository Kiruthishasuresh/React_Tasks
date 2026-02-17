import React from 'react'
import movie_list from './Movies'
import '../App.css'  
function Movie() {
  return (
    <div className="cards-container">
      {movie_list.map((m, index) => (
        <article className="card" key={index}>
          <img src={m.url} width={200} height={300} alt={m.name} />
          <h3>{m.name}</h3>
          <p>{m.publishedDate}</p>
        </article>
      ))}
    </div>
  )
}

export default Movie
