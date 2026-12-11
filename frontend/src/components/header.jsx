import React from 'react'
import {Link} from 'react-router-dom' 

const Header = () => {
  return (
    <div className="flex flex-row gap-3 navbar text-2xl font-bold link link-info justify-center p-11">
    
      <Link to={"/"}>Home</Link>
      <Link to={"/"}>Edit Profile</Link>
      <Link to={"/product"}>Products</Link>
      <Link to={"/contact-us"}>Contact Us</Link>

      
    </div>
  )
}

export default Header
