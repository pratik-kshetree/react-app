//import logo from './logo.svg';
import React,{  useState } from 'react';
import './App.css';
 import About from './components/About';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
import Info from './components/Info';
import Home from './components/Home';
import Instaclone from './Projects/Instaclone/Instaclone';
import AmazonClone from './Projects/AmazonClone/AmazonClone';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  
} from "react-router-dom";

function App(){
  const [mode, setMode] = useState('light');
      
const changeMode=(modeValue)=>{
     
        setMode(modeValue);
       document.body.style.backgroundColor =modeValue;
      document.body.style.color="white";
      showAlert("info", `${modeValue} mode enabled`);
}

    //THIS FUNCTION DOESNOT WORK WHEN INSIDE SELECT

//   const changeMode = (mode)=>{
//     if(mode !== "dark"){
//       setMode('dark');
//            document.body.style.backgroundColor ='rgb(59, 58, 58)';
//            document.body.style.color ='white';    // by using this we can change text color
//            showAlert("success ","Darkmode enabled");
//     }
//     else{
//       setMode('light');
//       document.body.style.backgroundColor ='white';
//       document.body.style.color ='black';
//       showAlert("success ","Lightmode enabled");

//     }
//   }
//   const redMode=()=>{
//    // if(mode === "light" || mode==="dark" || mode ==="blue" || mode==="yellow"){
//       setMode("red");
//          document.body.style.backgroundColor="rgb(89, 4, 8)";
//          document.body.style.color="white";
//          showAlert("success","Redmode Enabled");
//   }    
 
//   const yellowMode=()=>{
//       setMode("yellow");
//          document.body.style.backgroundColor="yellow";
//          document.body.style.color="white";
//          showAlert("success","Yellowmode Enabled");
//   }

// const blueMode=()=>{
//       setMode("blue");
//          document.body.style.backgroundColor='blue';
//          document.body.style.color="white";
//          showAlert("success","Bluemode Enabled");
//     }  

  const[alert,setAlert] = useState(null);
 
    const showAlert=(type,message)=>{
      setAlert({
       type:type,
       msg:message
      });

      setTimeout(() => {
        setAlert(null);
      }, 2000);
    };
  

  return (
   <>
      
      <Router>
       <Navbar title="TextUtils"  forabout="About" mode={mode} togglemode={changeMode} /*redMode={redMode} blueMode={blueMode}  yellowMode={yellowMode}*//>
    {/* <Navbar/> */}
       
       <Alert alertMsg={alert}/>

      
      <Routes>
           <Route path="/about" element={<About mode={mode} /> } />

         <Route path="/textform" element={<Textform showAlert={showAlert} heading="Word Counter" mode={mode} />} />
     
     <Route path="/info" element={<Info/>}/>
     <Route path="/" element={<Home/>}/>

      <Route path="/trynow" element={<Textform/>}/>
      
<Route path="/instaclone"  element={<Instaclone/>}/>

<Route path="/info" element={<Info/>}/>

<Route path="/amazonclone" elsement={<AmazonClone/>}/>
      </Routes>
    
   </Router>
   
    {/* <div className="container">
   <Textform showAlert={showAlert} heading="Word Counter"  mode={mode}/>
   </div>  */}

   {/*  class container has its own css on bootstrap */}
   
    {/* <div className="container my-3">
   <About/>
   </div> */}
    </>
  );
  
}


export default App;

