import React , {useState} from 'react'

export default function Textform(props) {

const [text,setText] = useState("Type here");

const inUppercase=()=>{
  if(text === " "){
    props.showAlert("info","Textbox is empty");

  }
  else{
    let newText=text.toUpperCase();
    setText(newText);
    props.showAlert("info","Text changes to uppercase");
}
}

const inLowercase=()=>{
  if(text === " "){
    props.showAlert("info","Textbox is empty");

  }else{
    let newText=text.toLowerCase();
    setText(newText);
    props.showAlert("info","Text changes to Lowercase");
  }
}

const speak = () => {
  if(text === " "){
    props.showAlert("info","Textbox is empty");
  }
  else{
  let msg = new SpeechSynthesisUtterance();
  msg.text = text;
  window.speechSynthesis.speak(msg);
}
}

const reverse = ()=>{
  if(text === " "){
    props.showAlert("info","Textbox is empty");
 }
else{
setText(text.split("").reverse().join(""));
props.showAlert("info","Text changes to reverse order");
}
}

const copyText = ()=>{
  if(text === " "){
    props.showAlert("info","Textbox is empty");

  }else{
     //let copying = text.select();
      navigator.clipboard.writeText(text);
      props.showAlert("info","Text Copied");
  }
}

const clearText = ()=>{
  if(text === " "){
    props.showAlert("info","Textbox is empty");

  }else{
  setText(" ");
        props.showAlert("info","Text Cleared");
  }
}

const handleonchange=(e)=>{
    setText(e.target.value)
}
  return (
    <>
    <div>   
<div className="mb-3">
    <h1>{props.heading} </h1>
  <textarea className="form-control" onChange={handleonchange} value={text} id="textarea" rows="10" style={{backgroundColor : props.mode==="light"?"rgb(240, 238, 237)":"rgb(36, 35, 35)",color : props.mode==="light"?"black":"white"}}></textarea>
</div>

<button className="btn btn-primary mx-1 my-1" onClick={inUppercase}>
    convert to uppercase</button>   
<button className="btn btn-outline-danger mx-1 my-1" onClick={inLowercase}>
    Convert to lowercase</button>   
<button className="btn btn-warning mx-1 my-1" onClick={speak}>
    text to speak</button>   
<button className="btn btn-outline-primary mx-1 my-1" onClick={reverse}>
    Reverse</button>   
<button className="btn btn-primary mx-1 my-1" onClick={copyText}>
    Copy text</button>   
<button className="btn btn-danger mx-1 my-1" onClick={clearText}>
    Clear</button>   
</div>

<div className="container my-3">
  <h1>Your text </h1>
  <p>{text.split(/\s+/ ).filter((element)=>{return element.length !== 0}).length} words {text.length} letters</p>
</div>
</>
  )
}
// why use onchange ?
//  Either remove the value="" if not needed, or
// If you use value, also use onChange to update it properly.

