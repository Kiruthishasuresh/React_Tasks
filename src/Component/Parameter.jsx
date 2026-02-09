import React from 'react';
import '../App.css';
{/* child class */}
function Parameter({name,dept,year}) {
  return (
    <div className='student' >
        <h2>Student_info</h2>
      <h3>{name}</h3>
      <h3>{dept}</h3>
      <h3>{year}</h3>
    </div>
  );
}

export default Parameter;
