import React from 'react'
import "./Navbar.css"
import { assets } from '../../assets/assets'

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="navbar-left">
        <img className='logo' src={assets.logo} alt=""/>
        <div className="navbar-admin-title">
        <img src={assets.web_name} alt="" className='web-name' />
        <p>Admin Panel</p>
        </div>
        </div>
        <img className='profile' src={assets.profile_image} alt="" />
    </div>
  )
}

export default Navbar
