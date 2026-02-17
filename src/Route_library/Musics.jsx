import React from 'react'
import music_list from './Music'
import '../App.css'  
function Musics() {
  return (
    <div className="cards-container">
      {music_list.map((mu, index) => (
        <article className="card" key={index}>
          <img src={mu.url} alt={mu.name} />
          <h3>{mu.name}</h3>
          <p>{mu.PublishDate}</p>
        </article>
      ))}
    </div>
  )
}

export default Musics
