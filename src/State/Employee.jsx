import React from 'react';
import { useState } from 'react';
function Employee() {
    const [detail,setDetail]=useState({name:"kiruthi",Dept:"CT",salary:"150000"});
  return (
    <div>
      Enter Salary <input type="text" value={detail.salary} onChange={(e)=>setDetail({...detail,salary:e.target.value})}/>
      <p>{detail.name} - {detail.Dept} - {detail.salary}</p>
    </div>
  );
}

export default Employee;
