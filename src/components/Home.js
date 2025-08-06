import React from 'react'
import '../App.css';
export default function Home() {
  return (
    <div>
      <div className="container ">
        <img src="https://user-images.githubusercontent.com/94471189/193782622-db0071f8-122e-4909-83a8-fe5da257febc.png" alt="Textutil-image"
        height="300px" style={{marginLeft:"350px"}}
        />
      </div>
      <div className='container-focus' style={{padding:"44px"}}>
      <h1>Welcome to <span className="text-primary">TextUtils</span></h1>
      <p>
        <span style={{fontSize:'25px'}}>T</span>extUtils is a powerful utility tool designed to simplify and enhance your text-related tasks.  Whether 
        you're writing articles, coding, blogging, or editing assignments, TextUtils provides quick   tools to
         convert text to uppercase or lowercase, reverse it, copy it, clear it, and even listen to it using
          speech synthesis.These small but efficient features save time and reduce effort in day-to-day text 
          operations
      </p>
      <p>
        Ideal for students, content creators, and developers, TextUtils ensures a distraction-free and interactive
         interface where users can focus on their words. It's lightweight, fast, and fully responsive, making it 
         usable on both desktop and mobile. With multiple theme  modes like Dark, Red, Blue, and Yellow, you can
          personalize the experience based on your mood or environment.
      </p>
         </div>
     
    </div>
  )
}
