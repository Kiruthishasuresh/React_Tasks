import React, { useState } from 'react';
function Employeeform() {
  const [employee, setEmployee] = useState({
    fullName: "",
    department: "",
    techSkills: [],
    country: ""
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setEmployee((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
            ? [...prev[name], value]               
            : prev[name].filter((skill) => skill !== value) 
          : value                                  
    }));
  };
  return (
    <div>
      <h1>Employee Form</h1>
      <form>
        <label>Name:</label>
        <input type="text" name="fullName"value={employee.fullName} onChange={handleInputChange}/>
        <br/>
        <label>Department:</label>
        <input type="text" name="department" value={employee.department} onChange={handleInputChange}/>
        <br/>
        <label>Tech Skills:</label> 
        <input type="checkbox" name="techSkills" value={"JavaScript"} onChange={handleInputChange}/>JavaScript
        <input type="checkbox" name="techSkills" value={"Python"} onChange={handleInputChange}/>Python
        <input type="checkbox" name="techSkills" value={"Java"} onChange={handleInputChange}/>Java
        <br/>
        <label>Country:</label>
        <select name="country" value={employee.country} onChange={handleInputChange}>
            <option value="">Select Country</option>    
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
        </select>
        <button type="submit">Submit</button>

      </form>
        <h2>Employee Details:</h2>
        <p>{employee.fullName}</p>
        <p>{employee.department}</p>
        <p>{employee.techSkills.join(', ')}</p>
        <p>{employee.country}</p>
    </div>
  );

}
export default Employeeform;
