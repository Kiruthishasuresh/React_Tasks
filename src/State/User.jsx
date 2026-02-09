import React from 'react';
import { useState } from 'react';

function User() {
    const[user,setUser]=useState("enter name");

  return (
    <div>
        <h1>User State Example</h1>
        <input type="text" value={user} onChange={(e)=>setUser(e.target.value)}/>
        <p>hii {user}</p>

      
    </div>
  );
}

export default User;
