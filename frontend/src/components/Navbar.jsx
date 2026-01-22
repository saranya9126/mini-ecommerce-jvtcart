import React from 'react'
import Search from './Search'
import { Link } from 'react-router-dom'

const Navbar = ({cardItems}) => {
  return (
    <div>  <nav className="navbar row">
      <div className="col-12 col-md-3">
        <div className="navbar-brand">
          <Link to={'/'}>
           <img width="150px" src="https://ik.imagekit.io/1augh61ke9/New%20Folder/New%20Folder%201/logo%20(1).png" /></Link>
         
        </div>
      </div>

      <div className="col-12 col-md-6 mt-2 mt-md-0">
        <Search/>
        
      </div>
<Link to={'/cart'}>
<div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
        <span id="cart" className="ml-3"> Cart</span>
        <span className="ml-1" id="cart_count">{cardItems?.length||0}</span>
      </div>
      </Link>
      
    </nav></div>
  )
}

export default Navbar