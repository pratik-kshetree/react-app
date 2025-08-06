import React from 'react'
import './AmazonClone.css';
export default function AmazonClone() {
  return (
    <>
      
<header>
    <div className="navbar">
        {/* <!-- first part --> */}
        <div className="nav-logo border">
        <div className="logo"></div>
    </div>
    {/* <!-- second part --> */}
    <div className="nav-address border">
        <p className="add-first">Deliver to</p>
        <div className="address ">
            <i className="fa-solid fa-location-dot"></i>
            Nepal
        </div>
    </div>
    {/* <!-- third part --> */}
      <div className="nav-searchbar">
            <select  className="departments">
            <option value="All">All</option>
            <option value="fashion">fashion</option>
            <option value="beauty">beauty</option>
            <option value="computer">computer</option>
            <option value="baby">baby</option>
        </select>
        <input placeholder="Search Amazon"/>
        <button>
            <i className="fa-solid fa-magnifying-glass"  id="magnify"></i>
        </button>
     </div>
   {/* <!-- fourth part --> */}
    <div className="language border">
        <i className="fa-solid fa-flag-usa" id="flag"></i>
        <select className="lang">
            <option className="bhasa">En</option>
            <option className="bhasa">Nep</option>
            <option className="bhasa">Hin</option>
            <option className="bhasa">Chin</option>
        </select>
    </div>
    {/* <!-- fifth part --> */}
     <div className="nav-sign-in border">
        <p><span>Hello,Sign in</span></p>
        <p className="accounts">Accounts & lists </p>
     </div>
     <div className="nav-return border">
        <p><span>Returns </span></p>
        <p className="accounts"> & Orders </p>
     </div>
     {/* <!-- sixth part --> */}
      <div className="nav-cart border">
        <i className="fa-solid fa-cart-shopping" ></i>
        Cart
      </div>
    </div>
    {/* <!--  panel   --> */}
<div className="panel">
{/* <!-- first part panel --> */}
 <div className="menu">
    <i className="fa-solid fa-bars"></i>
    All
 </div>
  <div className="panel-lists">
      <p>Today's Deals</p>
      <p>Customer Service</p> 
      <p>Registry</p>
      <p>Gift Cards</p>
      <p>Sell</p>
  </div>
  </div>
</header>
    {/* <!-- hero section --> */}

 <div className="hero-section">
    <div className="hero-msg">
        You are on amazon.com.You can also shop on amazon Nepal for millions of products with fast local delivery. <a href=" ">Click here to go to amazon.in</a>
   </div>
 </div>
 {/* <!-- shop-section --> */}
 <div className="shop-section">
    <div className="box">
        <div className="box-content">
        <h2>Gadgets</h2>
        <div className="shop-img" style={{backgroundImage: "url(first-.jpg);"}}></div>
        See more...
     </div> 
     </div>
    <div className="box">
        <div className="box-content">
            <h2>Fashion</h2>
            <div className="shop-img" style={{backgroundImage: "url(second.jpg);"}}></div>
            See more...
         </div> 
    </div>
    <div className="box"> 
         <div className="box-content">
        <h2>Personal care</h2>
        <div className="shop-img" style={{backgroundImage: "url(third.jpg);"}}></div>
        See more...
     </div> 
    </div>
    <div className="box">
        <div className="box-content">
            <h2>Toys</h2>
            <div className="shop-img" style={{backgroundImage: "url(fourth.jpg);"}}></div>
            See more...
         </div> 
    </div>
    {/* <!-- repeat of upper four divs --> */}
    <div className="box">
        <div className="box-content">
        <h2>Gadgets</h2>
        <div className="shop-img" style={{backgroundImage: "url(first-.jpg);"}}></div>
        See more...
     </div> 
     </div>
    <div className="box">
        <div className="box-content">
            <h2>Fashion</h2>
            <div className="shop-img" style={{backgroundImage: "url(second.jpg);"}}></div>
            See more...
         </div> 
    </div>
    <div className="box"> 
         <div className="box-content">
        <h2>Personal care</h2>
        <div className="shop-img" style={{backgroundImage: "url(third.jpg);"}}></div>
        See more...
     </div> 
    </div>
    <div className="box">
        <div className="box-content">
            <h2>Toys</h2>
            <div className="shop-img" style={{backgroundImage: "url(fourth.jpg);"}}></div>
            See more...
         </div> 
    </div>
    
 </div>
 {/* <!-- ending part --> */}
 <footer>
    <div className="footers-panel">
        Back to top
    </div>
    <div className="footers-bottom-panel">
        <div className="foot-first">
          <h4>Get to Know Us</h4>  
<a href=" ">Careers</a>
<a href=" ">Blog</a>
<a href=" ">About Amazon</a>
<a href=" ">Investor Relations</a>
<a href=" ">Amazon Devices</a>
<a href=" ">Amazon Science</a>
</div>
<div className="foot-first">
    	<h4>Make Money with Us</h4>
<a href=" ">Sell products on Amazon</a>
<a href=" ">Sell on Amazon Business</a>
<a href=" ">Sell apps on Amazon</a>
<a href=" ">Become an Affiliate</a>
<a href=" ">Advertise Your Products</a>
<a href=" ">Host an Amazon Hub</a>
</div>
<div className="foot-first">
    <h4>Get to Know Us</h4>  
<a href=" ">Careers</a>
<a href=" ">Blog</a>
<a href=" ">About Amazon</a>
<a href=" ">Investor Relations</a>
<a href=" ">Amazon Devices</a>
<a href=" ">Amazon Science</a>
</div>
<div className="foot-first">
  <h4>Make Money with Us</h4>
<a href=" ">Sell products on Amazon</a>
<a href=" ">Sell on Amazon Business</a>
<a href=" ">Sell apps on Amazon</a>
<a href=" ">Become an Affiliate</a>
<a href=" ">Advertise Your Products</a>
<a href=" ">Host an Amazon Hub</a>
</div>
    </div>
<hr/>
<div className="footers-panel3">
    <div className="logo"></div>
</div>
<div className="footers-panel4">
    <div className="pages">
        <a href=" ">Conditions of Use</a>
        <a href=" ">Privacy Notice</a>
        <a href=" ">Your Ads Privacy Choices</a>
    </div>
    <div className="copyright">
        © 1996-2024, Amazon.com, Inc. or its affiliates
    </div>
</div>
</footer>




    </>
  )
}
