import React, { useState } from "react";
export default function AddStudent(){
    const[name,setName]=useState("");
    const[Student, setStudent]=useState([]);
    const handleAdd=()=>{
        if(name.trim()){
            setStudent([...Student,name]);
            setName("");
        }
    };
    return(
        <div>
            <h2>Add Student</h2>
            <input 
            type="text"
            value={name}
            placeholder="Enter student name"
            onChange={(e)=>setName(e.target.value)}/>
            <button onClick={handleAdd}>Add</button>
            <h3> Current Students:</h3>
            <ul>
                {Student.map((s,i)=><li key={i}>{s}</li>)}
            </ul>
        </div>
    );
}