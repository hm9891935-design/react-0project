import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import Navitem, { NavitemDropDown } from '../../Components/Navitem/Navitem';

export default function Header(props) {
  return (
    <div className="navbar navbar-expand-md navbar-dark cyborg-navbar">
      <div className="container">
        <a href="/" className="navbar-brand">
          <img src={logo} alt="" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainmenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainmenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/Browse" className="nav-link">Browse</Link>
            </li>
            <li className="nav-item dropdown">
              <a
                href="/#"
                className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                Details
              </a>
              <ul className="dropdown-menu">
                <li className="nav-item">
               <Link to="/Details" className="nav-link">
    Details
  </Link>
</li>
              </ul>
            </li>
            <li className="nav-item">
<Link to="/Streams" className="nav-link">Streams</Link>            </li>
            <li className="nav-item">
              <Link to="/Profile" className="nav-link">Profile</Link>
            </li>
            <li className="nav-item">
  <Link to="/Profile" className="nav-link profile-header-btn">
    Profile
  </Link>
</li>
          </ul>
        </div>
      </div>
    </div>
  );
}