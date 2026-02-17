import React from 'react';
import { useState } from 'react';
import '../App.css'
function BookStore() {
    const [Book,setBook]=useState({
        ISBN:"",
        Title:"",
        Author:"",
        Price:""
    });
    const [Submit,setSubmit]=useState(false);
    const [View,setView]=useState(false);
    const handleInputChange=(e)=>{
        const{name,value}=e.target;
        setBook((prev)=>({
            ...prev,
            [name]:value
        }));
    }
    const handleAdd=(e)=>{
        e.preventDefault();
        setSubmit(true);
    }
    const handleView=(e)=>{
        e.preventDefault();
        setView(true);
    }
    
  return (
    <div className='container1'>
      <form>
        <label>ISBN:</label><input type="text" name="ISBN" value={Book.ISBN} onChange={handleInputChange}/>
        <br></br>
        <br></br>
        <label>Title:</label><input type="text" name="Title"value={Book.Title} onChange={handleInputChange}/><br></br>
        <br></br>
        <label>Author:</label><input type="text" name="Author" value={Book.Author} onChange={handleInputChange}/><br></br>
        <br></br>
        <label>Price:</label><input type="text" name="Price" value={Book.Price} onChange={handleInputChange}/><br></br>
        <br></br>
         <button onClick={handleAdd}>Add Book</button>
         <button onClick={handleView}>View Book</button>
         {Submit&&(<p>Book Added Successfully</p>)}
         {View&&(<div><p>{Book.ISBN}</p>
         <p>{Book.Title}</p>
         <p>{Book.Author}</p>
         <p>{Book.Price}</p></div>)}
      </form>
    </div>
  );
}

export default BookStore;
