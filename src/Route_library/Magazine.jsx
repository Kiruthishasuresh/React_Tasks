import React from 'react'
import magazine_list from './Magazines'
import '../App.css'  
function Magazine() {
  return (
    <div className="cards-container">
      {magazine_list.map((ma, index) => (
        <article className="card" key={index}>
          <img src={ma.url} width={200} height={300} alt={ma.name} />
          <h3>{ma.name}</h3>
          <p>{ma.PublishDate}</p>
        </article>
      ))}
    </div>
  )
}

export default Magazine
