import React from 'react';
import { useState } from 'react';
import '../App.css';
function Increment() {
    const [count,setCount]=useState(0);
  return (
    <div>
      <h1>initial count:{count}</h1>
      <div className='buttonstyle'>
      <input type="button"value="👍Increment" onClick={(e)=>setCount(count+1)}/>
      <input type="button"value="👎decrement" onClick={(e)=>setCount(count-1)}/>
      <input type="button"value="🔄️reset"onClick={(e)=>setCount(0)}/></div>
    </div>
  );
}

export default Increment;
