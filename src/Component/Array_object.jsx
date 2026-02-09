import React from 'react';
import '../App.css';
import car from './car';
function Array_object() {
  
  return (
    <div >
        <br/>
      <h1>Car Details</h1><div class='container'>{
        car.map((carItem, index) => (
            <article key={index}>
            <img src={carItem.url} alt={carItem.name} height={150} width={150}/>
                <h2>{carItem.name}</h2>
                <p>Color: {carItem.color}</p></article>))
      }</div>
    </div>
  );
}

export default Array_object;
