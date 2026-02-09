import { useState } from 'react'
import './App.css'   
import Page from './Component/Function'
import Object from './Component/Object'
import Parameter from './Component/Parameter'
import Greeting from './Component/Greeting'
import Array_object from './Component/Array_object'
import User from './State/User'
import Increment from './State/Increment'
import Employee from './State/Employee'
import Toogle from './State/Toogle' 
import Colour from './State/Colour'
import FetchData from './State/FetchData'
import Employeeform from './State/Employeeform'
function App() {
   return (
    <div className='layout' >
    {/*<h1>Hello, This is My React Project</h1> 
    <h1>guysss</h1><Greeting/>
    <Page/>
    <Object/>
    <Parameter name="kiruthi" dept="CST" year="3rd"/>
    <Array_object/>
    <User/>
    <Increment/>
    <Employee/><Toogle/> <FetchData/>
    <Colour/>*/}
   
    <Employeeform/>
  </div>
  )
}

export default App
