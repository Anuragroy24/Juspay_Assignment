import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './TopNav.css';

const TopNav = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className={`top-nav ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="nav-left">
        <div className="breadcrumb">
          <span>Dashboards</span>
          <span className="separator">/</span>
          <span>Default</span>
        </div>
      </div>
      
      <div className="nav-center">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search..." />
        </div>
      </div>
      
      <div className="nav-right">
        <button className="theme-toggle" onClick={toggleTheme}>
          {isDark ? '☀️' : '🌙'}
        </button>
        <button className="nav-icon">🔔</button>
        <button className="nav-icon">⊞</button>
        <button className="nav-icon">👤</button>
      </div>
    </div>
  );
};

export default TopNav;
