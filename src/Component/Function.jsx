import React from 'react';
import '../App.css'
function calc(r){
  return 3.14*r*r;
}
function Function() {
   const a="CALC";
  return (
    <div>
      <h2>{a}</h2>
      <h2>Area of the circle{calc(6)}</h2>
    </div>
  );
}
export default Function;