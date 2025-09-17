import React,{useState} from"react";
export default function Students(){
    const [Student]=useState(["Hitesh Athwal","Sanket More","Rohit Shinde","Omkar Shinde"]);
    return(
        <div>
            <h2>Student List</h2>
            <ul>
                {Student.map((name,idx)=><li key={idx}>{name}</li>)}
            </ul>
        </div>
    );
}