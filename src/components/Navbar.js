import React from "react";
import{Link} from"react-router-dom";
function Navbar(){
    return(
        <nav style={{padding:"10px",background:"282c34"}}>
            <Link to="/" style={linkstyle}>Home</Link>
            <Link to="/students" style={linkstyle}>Students</Link>
            <Link to="/addstudent" style={linkstyle}>Add Student</Link>
            <Link to="/profile" style={linkstyle}>Profile</Link>

        </nav>
    );
}
const linkstyle={
    color:"white",
    marginRight:"15px",
    textDecoration:"none"
};
export default Navbar;