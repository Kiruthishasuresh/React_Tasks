import React, { useState } from 'react';

function Toogle() {
    const [click,setClick]=useState(true);
    setClick();
  return (
    <div>
         <h1>please click</h1>
        <button onClick={()=>setClick(!click)}>{click?"hide":"show"}</button>
           {click && <h1>Welcome to KCE</h1>}
    </div>
  );
}

export default Toogle;
