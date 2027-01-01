//Filename: Header.jsx
//Author: Kyle McColgan
//Date: 31 December 2026
//Description: This file contains the Header component for the personal React project.

import profilePic from "/images/kdm-ocean-01.png";
import "./Header.css";

function Header()
{
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <div className="header-identity">
            <img
              className="header-avatar"
              src={profilePic}
              alt="Portrait of Kyle D. McColgan"
              width="160"
              height="160"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <h1 className="header-title">Kyle D. McColgan</h1>
          </div>
          <p className="header-tagline">
            Building simple, modern software systems.
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
