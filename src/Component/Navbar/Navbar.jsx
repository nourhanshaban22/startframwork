
//import { Link } from "react-router";

import { NavLink } from "react-router";
import "./Navbar.css"
export default function Navbar() {
  return <>
  <nav className="navbar navbar-expand-lg bg-main-color text-white ">
  <div className="container">
    <NavLink className="navbar-brand text-white fs-1 capitalize fw-bolder" to="#">Start Framwork</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item text-white">
          <NavLink className="nav-link text-white capitalize fw-bolder" aria-current="page" to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white capitalize fw-bolder" to="/about">ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white capitalize fw-bolder" to="/portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white capitalize fw-bolder" to="/contact">CONTACT</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>

  </>
}
