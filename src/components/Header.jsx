import React from "react";

const Header = ({ onHomeClick, onExploreClick }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="brand" onClick={onHomeClick}>
          <div className="logo-icon">
            <svg
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 9L12 3L22 9L12 15L2 9Z"
                stroke="white"
                strokeWidth="1.5"
                fill="white"
                fillOpacity="0.2"
              />
              <path
                d="M5 11V16L12 20L19 16V11"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
              <path d="M12 20V15" stroke="white" strokeWidth="1.5" />
              <path d="M8 13L8 16.5" stroke="white" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="brand-text">
            <h1>Gowdiit Language School</h1>
            <p>Free for everyone • Learn anytime</p>
          </div>
        </div>

        <nav className="nav">
          <button className="nav-btn" onClick={onHomeClick}>
            Home
          </button>
          <button className="nav-btn" onClick={onExploreClick}>
            Explore Courses
          </button>
          <button className="nav-btn highlight" onClick={onExploreClick}>
            Start Learning
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
