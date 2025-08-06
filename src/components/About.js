//import React ,{useState} from 'react'
import { Link } from 'react-router-dom';

export default function About(props) {
 

// const [currentMode,setMode]=useState({
//          color:"black",
//          backgroundColor:"white"
// });

let currentMode={
  color:props.mode === "dark"?"white":"black",
 backgroundColor:props.mode === "dark"?"black":"white"
}

// const [text,setText]=useState("Enable dark mode");

// const clickable = ()=>{
//         if(currentMode.backgroundColor === "white"){
//           setMode({
//             color:"white",
//             backgroundColor:"black",
//             border:"1px solid white"
//           })
//           setText("Enable light mode");
//         }
//         else{
//           setMode({
//             color:"black",
//             backgroundColor:"white"
//           });
//           setText("Enable dark mode");
//        }
// }
  return (
    <div className="container" style={currentMode} >
        <h1 className="my-4 text-primary" >About US</h1>
      <div className="accordion" id="accordionExample" >
  <div className="accordion-item" style={currentMode}>
    <h2 className="accordion-header">
      <button className="accordion-button" style={currentMode} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
       <h5> What is TextUtils?</h5>
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={currentMode}>
        <strong>A tool to simplify text manipulation</strong> : powerful and lightweight web app that helps you perform  converting case, copying, clearing, and reversing text. It also supports text-to-speech and real-time word/character counting — ideal for writers, developers, and students.
      </div>
    </div>
  </div>
  <div className="accordion-item" style={currentMode}>
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={currentMode} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        <h5>Why Choose TextUtils?</h5>
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
       <ul>
            <li> 🔤 Convert text to uppercase/lowercase</li>
            <li>🔁 Reverse any text input</li>
            <li>🗣️ Text-to-speech to read text aloud</li>
            <li>📋 Copy text with one click</li>
            <li>❌ Clear text instantly</li>
            <li>🎨 Multiple color modes (Dark, Red, Blue, Yellow)</li>
            <li>⚡ Real-time word and character count</li>
      </ul> 
      </div>
    </div>
  </div>
  <div className="accordion-item" style={currentMode}>
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={currentMode} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
       <h5>Textutil For All</h5>
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body text-primary">
        <b> TextUtils isn't just a tool — it's your smart writing companion!</b>.
      </div>
    </div>
  </div> 
</div>
<Link to="/trynow"><button className='btn btn-danger my-3'>Try now</button></Link>
    </div>
  )
}
