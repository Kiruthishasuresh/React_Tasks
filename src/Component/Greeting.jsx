import React from 'react';

function Greeting() {
    const date=new Date().getHours();
    let greet="";
    greet=date<12?"goodmorning":date<18?"goodafternoon":"goodevening";

  return (
    <div>
        <h3>hii {greet}</h3>
      
    </div>
  );
}

export default Greeting;
