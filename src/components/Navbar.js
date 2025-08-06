import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className=" navbar navbar-expand-lg" style={{
                backgroundColor:props.mode==="black"?"rgb(36, 36, 38)":
                                props.mode === "red"?"rgb(128, 14, 4)":
                                props.mode === "yellow"? "rgb(145, 123, 12)":
                                props.mode === "blue" ? "rgb(8, 17, 59)":
                                "rgb(207, 207, 209)",
                color:props.mode==="white"        
    }}>
    <div className="container-fluid">
     <img src="https://user-images.githubusercontent.com/94471189/193782622-db0071f8-122e-4909-83a8-fe5da257febc.png"
      alt="Textutil-image" height="50px"/>
      {/* <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button> */}
      
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          
<li className="nav-item">
  <Link className="nav-link active text-info" aria-current="page" to="/" style={{color:props.mode==="light"? "black": "white" }}><b>Home</b></Link>
</li>
<li className="nav-item">
    <Link className="nav-link" to="/about" style={{color:props.mode==="light"? "black": "white" }} >  <b>{props.forabout}</b> </Link>
</li>
<li className="nav-item">
   <Link className="nav-link text-info" to="/textform" style={{color:props.mode==="light"? "black": "white" }}> <b>{props.title}</b> </Link>
</li>

<li className="nav-item">
  <Link className="nav-link " aria-current="page" to="/info" style={{color:props.mode==="light"? "black": "white" }}><b>Info</b></Link>
</li>

        </ul>
        <form className="d-flex" role="search">
          <input className="form-control me-4" type="search" placeholder="Search" aria-label="Search"/>
          <button className="btn btn-outline-success me-5" type="submit">Search</button>
        </form>
      
      </div>
      {/* <div className="form-check form-switch mx-3">
      <input className="form-check-input" onClick={props.togglemode} type="checkbox" role="switch" id="switchCheckDefault"
               disabled = {props.mode !== "dark" && props.mode !== "light"}/>
      <label className="form-check-label" htmlFor="switchCheckDefault" >Enable Dark Mode</label>
      </div> */}
      <div className="boxes mx-2" >
        <strong>Enable Diff Mode</strong>
    <select onChange={(e)=>props.togglemode(e.target.value)} className="mx-2" 
    style={{backgroundColor: props.mode === "light" ? "white" : "gray", color: props.mode === "light" ? "black" : "white"}}
>
  <option > Choose</option>
  <option style={{color:"black"}} value="black"> Dark</option>
  <option style={{color:"red"}} value="red" > Red</option>
  <option style={{color:"blue"}} value="blue" > Blue</option>
  <option style={{color:"yellow"}} value="yellow" >Yellow</option>
</select>
</div>
    </div>
    
  </nav>

  );
}
//just confirming the prop is string ;not compulsary
Navbar.propTypes = {
  title: PropTypes.string,
  about: PropTypes.string,
  
}

// instead of writing one by one in navbar we can erite it in default
// Navbar.defaultProps = {
//   title :'it was text',
//  about:'it was about'
// };