import React from 'react'
import './Instaclone.css';
import { Link } from 'react-router-dom';
export default function Instaclone() {
  return (
    <>
      

  <header>
   <Link to="/info"><button className="btn" style={{ backgroundColor: '#6fcf97', color: 'white',
                      marginLeft:"10px" }}>Go back</button>  </Link>

    <div className="intro">
        {/* <!-- 1st part --> */}
         <div className="photo">
            <div className="dp"></div>
         </div>
         {/* <!-- 2ndpart --> */}
         <div>  
        <div className="name">
           <b> <span>impratik45</span></b>
            <a href=" " className="edit">Edit profile</a>
            <a href=" " className="edit">View archive</a>
           <button><i className="fa-solid fa-gear"></i></button> 
        </div>
        {/* <!-- 3rdpart --> */}
         <div className="numbers">
          <b>10 <span>posts</span></b>
          <b>100 <span>followers</span></b>
          <b>100<span> following</span></b>
         </div>
        </div>

         {/* <!-- 4th part --> */}
            <div className="bio">
            <span>Pratik Kshetree</span>
            <section >Instagram Clone<br/>
              Design by using html and css</section> 
          </div>          
    </div>
<br/>
    <div className="highlights">
       <div className="stories">
        <div className="videos"></div>
        Highlights
      </div>
      <div className="stories">
        <div className="videos"></div>
        Highlights
      </div>
      <div className="stories">
        <div className="videos"></div>
        Highlights
      </div>
      <div className="stories">
        <div className="videos"></div>
        Highlights
      </div>
      <div className="stories">
        <div className="videos"></div>
        Highlights
      </div>

    </div>
  </header> 
  
  {/* <!-- hero section  --> */}
    
<div className="hero-section">
    {/* <!-- hero section first  --> */}

  <div className="select">
    <p><i className="fa-solid fa-table-cells"></i>Posts</p>
    <p><i className="fa-solid fa-bookmark"></i>Saved</p>
    <p><i className="fa-regular fa-circle-user"></i>Tagged</p>
  </div>

  {/* <!-- hero-sec second --> */}
   <div className="mid-section">
        <div className="posts" style={{backgroundImage:"url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage: "url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage: "url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage: "url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage: "url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage:"url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage: "url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage: "url(flowersix.jpg)"}}></div>
        <div className="posts" style={{backgroundImage:"url(flowersix.jpg)"}}></div>
   </div>
</div>
{/* //<!-- footer --> */}
 <div className="footers">
  <div className="links">
    
      <a href=" ">Meta</a>
      <a href=" ">About</a>
      <a href=" ">Help</a>
      <a href=" ">Privacy</a>
      <a href=" ">Locations</a>
      <a href=" ">Meta verified</a>
      <a href=" ">Threads</a>
      <a href=" ">Jobs</a>
      <a href=" ">vlogs</a>

  </div>

  <div className="copyright">
    <select>
      <option>English</option>
      <option>Nepali</option>
      <option>Chinese</option>
      <option>Hindi</option>
      <option>Newari</option>
      <option>German</option>
    </select>
    © 2024 Instagram from Meta
  </div>
 </div>

      
    </>
  )
}
