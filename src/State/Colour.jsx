import React from 'react';
import { useState } from 'react';   
function Colour() {
    const [theme, setTheme] = useState("dark");
  return (
    <div style={{ backgroundColor: theme==="dark"?"blue":"lightgrey",color:theme==="dark"?"white":"black",height:"100vh" }}>
            <h1>This is {theme} theme</h1>
     <button onClick={()=>setTheme(theme==="dark"?"light":"dark")}>{theme==="dark" ?"light theme":"dark theme"}</button>
    </div>
  );
}

export default Colour;
