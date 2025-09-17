import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
        <NavLink to={'/about'}> About </NavLink>
        <NavLink to={'/blog'}> Blog </NavLink>
        <NavLink to={'/contact'}> Contact </NavLink>
    </nav>
  )
}

export default Navbar