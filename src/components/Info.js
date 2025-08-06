import React from 'react'
import { Link } from 'react-router-dom'

export default function Info() {
  return (
    <div>

<div class="container py-5">
  <div class="row g-4 text-center">

    {/* <!-- Image --> */}
    <div class="col-12 col-md-6 col-lg-2 offset-lg-1">
      <div class="card h-100 shadow-sm">
        <img src='https://image.cnbcfm.com/api/v1/image/108043097-1727989387071-gettyimages-2173579179-META_CONNECT.jpeg?v=1744292077&w=800&h=600&ffmt=webp'

        class="card-img-top rounded-circle p-3" alt="Pratik"/>
        <div class="card-body">
          <h5 class="card-title">Pratik</h5>
          <p class="card-text text-muted">Web Developer</p>
        </div>
      </div>
    </div>

    {/* <!-- Intro --> */}
    <div class="col-12 col-md-6 col-lg-2">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title text-primary">About Me</h5>
          <p class="card-text">
            BCA student from Nepal passionate about web development. I enjoy creating responsive, interactive websites using React.
          </p>
        </div>
      </div>
    </div>

    {/* <!-- Skills --> */}
    <div class="col-12 col-md-6 col-lg-2">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title text-success">Skills</h5>
          <ul class="list-unstyled text-start ps-3">
            <li>HTML, CSS, JS</li>
            <li>React, Bootstrap</li>
            <li>Java, Git</li>
          </ul>
        </div>
      </div>
    </div>

    {/* <!-- Projects --> */}
    <div class="col-12 col-md-6 col-lg-2">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title text-danger">Projects</h5>
          <ul class="list-unstyled text-start ps-3">
            <li>To-Do App</li><Link tp="">Clck here</Link>
            <li>Number Guessing Game</li><Link to="">Clck here</Link>
            <li>Text Editor</li><Link to="">Clck here</Link>
            <li>Tic Tac Toe</li><Link to="" >Clck here</Link>
            <li>Insta Clone</li><Link to="/instaclone">Click here</Link>
            <li>Amazon Clone</li><Link to="/amazonclone">Click here</Link>

          </ul>
        </div>
      </div>
    </div>

    {/* <!-- Contact --> */}
    <div class="col-12 col-md-12 col-lg-2">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title text-info">Contact</h5>
          <p class="mb-1">📧 pratik@email.com</p>
          <p class="mb-1">🔗 github.com/pratik</p>
          <p>💼 linkedin.com/in/pratik</p>
        </div>
      </div>
    </div>

  </div>
</div>



    </div>
  )
}
 
//       <div className="intro">
//         <p className="text-gray-700">
//   Hi! I'm Pratik, a BCA student and web development enthusiast from Nepal, learning React and loving to build 
//   cool web apps.
// </p>

//       </div>
//       <div className="hero-section" style={{display:'flex',justifyContent:'space-evenly'}}>
      

//         <div className="description" style={{marginRight:"150px"}}>
//                       <h1>Skills</h1>
//            <ul style={{color:'blue'}}>
//             <li>HTML</li>
//             <li>CSS</li>
//             <li>Javascript</li>

//            </ul>
//            <h1>Projects</h1>
//            <ul  style={{color:'blue'}}>
//             <li>Daraj clone with Reactjs</li>
//                         <li>Facebook clone with Reactjs</li>
//             <li>Instagram clone with Reactjs</li>

//            </ul>
//         </div>


//           <div className="image" style={{ backgroundImage: `url('https://image.cnbcfm.com/api/v1/image/108043097-1727989387071-gettyimages-2173579179-META_CONNECT.jpeg?v=1744292077&w=800&h=600&ffmt=webp')`,
//     backgroundSize: 'cover',
//     backgroundPosition: 'center',
//     height: '300px', // Set height or the image won't show
//     width: '300px',}}>
            
//         </div>

//       </div>