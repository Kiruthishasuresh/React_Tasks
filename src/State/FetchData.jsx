import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';

function FetchData() {
    const[user,setUser]=useState([]); 
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>setUser(data))
    },[])
    return (
    <div>
      {user.map((item)=>(
        <div key={item.id}>
          <h2>{item.name}</h2>
          <p>{item.email}</p>
        </div>
      ))}
    </div>
  );
}

export default FetchData;
