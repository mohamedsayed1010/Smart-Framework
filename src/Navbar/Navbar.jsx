import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <>
<nav className={`navbar navbar-expand-lg  p-3 ${styles.colorNav}`}>
  <div className="container  p-2">
    <Link className="navbar-brand text-light ps-3 fw-bold fs-2" to={"/"}>START FRAMEWORK</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse " id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fs-6 fw-bold ">
        <li className="nav-item  pe-lg-2">
          <NavLink className="nav-link text-light" to={'/about'}>ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-light" to={'/portfolio'}>PORTFOLIO</NavLink>
        </li>
        <li className="nav-item ps-lg-2">
          <NavLink className="nav-link text-light" to={'/contact'}>CONTACT</NavLink>
        </li>
       
      </ul>
      
    </div>
  </div>
</nav>

    </>
  )
}
